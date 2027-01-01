import test from "node:test";
import assert from "node:assert/strict";
import {validEntry} from "../src/lib/member/model.mjs";
import {onRequest} from "../member-backend/handler.mjs";
const sample={id:"abc",kind:"cup",title:"Coffee",payload:{rating:7}};
const env={MEMBER_ENABLED:"true",SUPABASE_URL:"https://example.supabase.co",SUPABASE_PUBLISHABLE_KEY:"fake-test-only",MEMBER_ORIGIN:"https://example.invalid",MEMBER_SESSION_KEY:Buffer.alloc(32,4).toString("base64url")};
const call=(path,opts={},e=env)=>onRequest({request:new Request(env.MEMBER_ORIGIN+"/api/members/"+path,opts),env:e});
test("sanitize schema, reject identity injection and prototype keys",()=>{assert.deepEqual(validEntry(sample),sample);assert.throws(()=>validEntry({...sample,user_id:"other"}));assert.throws(()=>validEntry({...sample,payload:JSON.parse('{"__proto__":{}}')}));assert.throws(()=>validEntry({...sample,payload:{data:"x".repeat(18000)}}));assert.throws(()=>validEntry({...sample,kind:"other"}));});
test("disabled by default, no unauthenticated records, no-store",async()=>{assert.equal((await call("records",{},{})).status,503);const r=await call("records");assert.equal(r.status,401);assert.match(r.headers.get("Cache-Control"),/no-store/);assert.deepEqual(await (await call("session")).json(),{signedIn:false,subscribed:false});});
test("cross-origin mutations fail before authentication",async()=>{for(const verb of ["POST","DELETE"]){const r=await call("records",{method:verb,headers:{Origin:"https://evil.invalid","Content-Type":"application/json"},body:JSON.stringify(sample)});assert.equal(r.status,403);}});
test("PKCE login sets encrypted host-only cookie, fixed callback and no credentials",async()=>{const r=await call("login");assert.equal(r.status,303);const loc=new URL(r.headers.get("location"));assert.equal(loc.origin,env.SUPABASE_URL);assert.equal(loc.searchParams.get("provider"),"google");assert.equal(loc.searchParams.get("redirect_to"),env.MEMBER_ORIGIN+"/api/members/callback");assert.equal(loc.searchParams.get("code_challenge_method"),"s256");assert.match(r.headers.get("Set-Cookie"),/__Host-stork-pkce=.*; Path=\/; Secure; HttpOnly; SameSite=Lax/);assert.equal((await call("callback?code=wrong")).status,303);});
test("forged session cookie rejected",async()=>{const r=await call("records",{headers:{Cookie:"__Host-stork-session=AAAA.BBBB"}});assert.equal(r.status,401);});
test("mock provider: session cookie validated and identity only from provider",async()=>{
 const real=globalThis.fetch, calls=[];
 globalThis.fetch=async (u,opts)=>{calls.push([u,opts]);if(u.includes("/token?"))return Response.json({access_token:"synthetic-token",expires_in:1200,refresh_token:"never-store-this"});if(u.endsWith("/auth/v1/user"))return Response.json({id:"12345678-1234-1234-1234-123456789abc",email:"test@example.invalid"});if(u.endsWith("/rpc/stork_session_active"))return Response.json(true);if(u.includes("/member_records?"))return new Response(null,{status:201});throw Error("unexpected");};
 try{
  const l=await call("login");const pkce=l.headers.get("Set-Cookie").split(";")[0];
  const cb=await call("callback?code=fake-code",{headers:{Cookie:pkce}});assert.equal(cb.status,303);
  const session=cb.headers.getSetCookie().find(s=>s.startsWith("__Host-stork-session=")).split(";")[0];assert.ok(!session.includes("synthetic-token"));assert.ok(!session.includes("never-store-this"));
  const r=await call("records",{method:"POST",headers:{Cookie:session,Origin:env.MEMBER_ORIGIN,"Content-Type":"application/json"},body:JSON.stringify(sample)});assert.equal(r.status,200);
  assert.equal(JSON.parse(calls.at(-1)[1].body).user_id,"12345678-1234-1234-1234-123456789abc");
  const r2=await call("records",{method:"POST",headers:{Cookie:session,Origin:env.MEMBER_ORIGIN,"Content-Type":"application/json"},body:JSON.stringify({...sample,user_id:"evil"})});assert.equal(r2.status,400);
 }finally{globalThis.fetch=real;}
});

test("advertising eligibility conservatively hides ads for any session or pending sign-in cookie",async()=>{
 const real=globalThis.fetch;globalThis.fetch=async()=>{throw Error("must not call provider");};
 try{
  const guest=await call("ad-state");assert.deepEqual(await guest.json(),{guest:true});assert.match(guest.headers.get("Cache-Control"),/no-store/);
  for(const Cookie of ["__Host-stork-session=opaque","__Host-stork-session=","__Host-stork-pkce=pending"]){
    const resp=await call("ad-state",{headers:{Cookie}});assert.deepEqual(await resp.json(),{guest:false});
  }
  assert.equal((await call("ad-state",{},{})).status,503);
 }finally{globalThis.fetch=real;}
});
