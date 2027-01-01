// Staged BFF for Cloudflare Pages. Not deployed until live credentials, schema and tests are approved.
// No service-role key, passwords, browser-held access tokens, refresh tokens or provider tokens.
import {validEntry,isRecordId} from "../src/lib/member/model.mjs";
const SESSION="__Host-stork-session", PKCE="__Host-stork-pkce";
const enc=new TextEncoder(), dec=new TextDecoder();
const b64=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
const unb64=s=>Uint8Array.from(atob(s.replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0));
const cookie=(name,value,age)=>`${name}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}`;
const cookies=req=>Object.fromEntries((req.headers.get("Cookie")||"").split(";").map(v=>v.trim().split(/=(.*)/s).slice(0,2)).filter(v=>v.length===2));
const baseHeaders={"Cache-Control":"no-store, private","Pragma":"no-cache","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","X-Frame-Options":"DENY","Content-Security-Policy":"default-src 'none'; frame-ancestors 'none'","Permissions-Policy":"camera=(), microphone=(), geolocation=()"};
const response=(body,status=200,extra={})=>new Response(JSON.stringify(body),{status,headers:{...baseHeaders,"Content-Type":"application/json; charset=utf-8",...extra}});
function redirect(location,values=[]){const h=new Headers({...baseHeaders,Location:location});for(const x of values)h.append("Set-Cookie",x);return new Response(null,{status:303,headers:h});}
const denied=(code=401)=>response({error:"denied"},code);
function config(env,origin){
 if(env.MEMBER_ENABLED!=="true"||typeof env.SUPABASE_URL!=="string"||!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(env.SUPABASE_URL)||!env.SUPABASE_PUBLISHABLE_KEY||!env.MEMBER_SESSION_KEY||env.MEMBER_ORIGIN!==origin||!origin.startsWith("https://"))throw Error("unavailable");
 const key=unb64(env.MEMBER_SESSION_KEY);if(key.byteLength!==32)throw Error("unavailable");
 return {...env,key,origin};
}
async function seal(c,purpose,data){
 const key=await crypto.subtle.importKey("raw",c.key,"AES-GCM",false,["encrypt"]);
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:enc.encode(c.origin+"|"+purpose)},key,enc.encode(JSON.stringify(data)));
 return b64(iv)+"."+b64(new Uint8Array(encrypted));
}
async function open(c,purpose,value){
 try{if(!value||value.length>3800)return null;const parts=value.split(".");if(parts.length!==2)return null;const key=await crypto.subtle.importKey("raw",c.key,"AES-GCM",false,["decrypt"]);const p=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(parts[0]),additionalData:enc.encode(c.origin+"|"+purpose)},key,unb64(parts[1]));const data=JSON.parse(dec.decode(p));return Number.isFinite(data.exp)&&data.exp>Date.now()?data:null;}catch{return null;}
}
async function provider(c,path,{token,method="GET",body,headers={}}={}){
 return fetch(c.SUPABASE_URL+path,{method,redirect:"error",headers:{apikey:c.SUPABASE_PUBLISHABLE_KEY,Accept:"application/json",...(token?{Authorization:"Bearer "+token}:{}),...(body===undefined?{}:{"Content-Type":"application/json"}),...headers},...(body===undefined?{}:{body:JSON.stringify(body)})});
}
async function readBody(req){
 if(!req.headers.get("Content-Type")?.startsWith("application/json"))throw Error("invalid");
 let total=0;const reader=req.body?.getReader();if(!reader)throw Error("invalid");const chunks=[];
 while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>18000){await reader.cancel();throw Error("limit");}chunks.push(value);}
 const body=new Uint8Array(total);let offset=0;for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.byteLength;}return JSON.parse(dec.decode(body));
}
async function auth(c,req){
 const s=await open(c,"session",cookies(req)[SESSION]);if(!s||typeof s.token!=="string")return null;
 const r=await provider(c,"/auth/v1/user",{token:s.token});if(!r.ok)return null;const user=await r.json();
 if(typeof user.id!=="string"||!/^[a-f0-9-]{36}$/i.test(user.id))return null;
 const active=await provider(c,"/rest/v1/rpc/stork_session_active",{token:s.token,method:"POST",body:{}});
 if(!active.ok||await active.json()!==true)return null;
 return {token:s.token,user};
}
export async function onRequest({request:req,env}){
 const url=new URL(req.url),path=url.pathname.replace(/\/$/,"");let c;
 try{c=config(env,url.origin);}catch{return response({error:"unavailable"},503);}
 const route=path.replace(/^\/api\/members\//,"");
 if(!["GET","POST","DELETE"].includes(req.method))return denied(405);
 // All state-changing API calls must be same-origin; no CORS or wildcard origin.
 if(req.method!=="GET"&&(req.headers.get("Origin")!==c.origin||req.headers.get("Sec-Fetch-Site")==="cross-site"))return denied(403);
 try{
  if(route==="login"&&req.method==="GET"){
   const verifier=b64(crypto.getRandomValues(new Uint8Array(32)));
   const challenge=b64(new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(verifier))));
   const q=new URLSearchParams({provider:"google",redirect_to:c.origin+"/api/members/callback",code_challenge:challenge,code_challenge_method:"s256"});
   const value=await seal(c,"pkce",{verifier,exp:Date.now()+600000});
   return redirect(c.SUPABASE_URL+"/auth/v1/authorize?"+q,[cookie(PKCE,value,600)]);
  }
  if(route==="callback"&&req.method==="GET"){
   const pkce=await open(c,"pkce",cookies(req)[PKCE]),code=url.searchParams.get("code");
   if(!pkce||typeof pkce.verifier!=="string"||!code||code.length>1024)return redirect(c.origin+"/members",[cookie(PKCE,"",0)]);
   const r=await provider(c,"/auth/v1/token?grant_type=pkce",{method:"POST",body:{auth_code:code,code_verifier:pkce.verifier}});
   if(!r.ok)return redirect(c.origin+"/members",[cookie(PKCE,"",0)]);
   const data=await r.json(),token=data.access_token,seconds=Math.min(3600,Number(data.expires_in));
   if(typeof token!=="string"||!Number.isFinite(seconds)||seconds<=0)return denied();
   const active=await provider(c,"/rest/v1/rpc/stork_session_active",{token,method:"POST",body:{}});
   if(!active.ok||await active.json()!==true)return redirect(c.origin+"/members",[cookie(PKCE,"",0),cookie(SESSION,"",0)]);
   // Only Supabase access token; never persist refresh/provider tokens.
   const sealed=await seal(c,"session",{token,exp:Date.now()+seconds*1000});
   if(sealed.length>3600)return denied();
   return redirect(c.origin+"/members",[cookie(PKCE,"",0),cookie(SESSION,sealed,Math.floor(seconds))]);
  }
  // Advertisement eligibility is deliberately conservative: no server session cookie
  // and no in-progress sign-in. No provider call, email, user ID or tracking.
  if(route==="ad-state"&&req.method==="GET"){
   const state=cookies(req);
   return response({guest:!Object.hasOwn(state,SESSION)&&!Object.hasOwn(state,PKCE)});
  }
  const a=await auth(c,req);
  if(route==="session"&&req.method==="GET"){
   if(!a)return response({signedIn:false,subscribed:false},200);
   const r=await provider(c,"/rest/v1/member_preferences?select=subscribed&limit=1",{token:a.token});if(!r.ok)return response({error:"unavailable"},503);const rows=await r.json();
   return response({signedIn:true,email:typeof a.user.email==="string"?a.user.email:undefined,subscribed:rows[0]?.subscribed===true});
  }
  if(!a)return denied();
  const token=a.token,user_id=a.user.id;
  if(route==="records"&&req.method==="GET"){
   const r=await provider(c,"/rest/v1/member_records?select=id,kind,title,payload,created_at&order=created_at.desc&limit=200",{token});if(!r.ok)return response({error:"unavailable"},503);return response(await r.json());
  }
  if(route==="records"&&req.method==="POST"){
   const entry=validEntry(await readBody(req));
   const r=await provider(c,"/rest/v1/member_records?on_conflict=user_id,id",{token,method:"POST",body:{...entry,user_id},headers:{Prefer:"resolution=ignore-duplicates,return=minimal"}});
   return r.ok?response({ok:true}):response({error:"save_failed"},r.status===409||r.status===400?409:503);
  }
  if(route==="record"&&req.method==="DELETE"){
   const x=await readBody(req);if(!x||Object.keys(x).join()!=="id"||!isRecordId(x.id))return denied(400);
   const r=await provider(c,"/rest/v1/member_records?id=eq."+encodeURIComponent(x.id)+"&user_id=eq."+encodeURIComponent(user_id),{token,method:"DELETE"});return r.ok?response({ok:true}):response({error:"unavailable"},503);
  }
  if(route==="subscription"&&req.method==="POST"){
   const x=await readBody(req);if(!x||Object.keys(x).join()!=="subscribed"||typeof x.subscribed!=="boolean")return denied(400);
   const r=await provider(c,"/rest/v1/rpc/set_stork_subscription",{token,method:"POST",body:{opt_in:x.subscribed}});return r.ok?response({ok:true}):response({error:"unavailable"},503);
  }
  if(route==="logout"&&req.method==="POST"){
   const r=await provider(c,"/auth/v1/logout?scope=local",{token,method:"POST"});if(!r.ok)return response({error:"unavailable"},503,{"Set-Cookie":cookie(SESSION,"",0)});return response({ok:true},200,{"Set-Cookie":cookie(SESSION,"",0)});
  }
  if(route==="account"&&req.method==="DELETE"){
   const x=await readBody(req);if(x?.confirm!==true||Object.keys(x).join()!=="confirm")return denied(400);
   const r=await provider(c,"/rest/v1/rpc/delete_stork_account",{token,method:"POST",body:{}});return r.ok?response({ok:true},200,{"Set-Cookie":cookie(SESSION,"",0)}):response({error:"unavailable"},503);
  }
  return denied(404);
 }catch{return response({error:"invalid_or_unavailable"},400);}
}
