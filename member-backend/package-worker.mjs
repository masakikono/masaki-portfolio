import {readFile,writeFile} from 'node:fs/promises';
const mode=process.argv[2];
if(!['preview','production'].includes(mode))throw Error('Explicit deployment mode required');
const model=await readFile('src/lib/member/model.mjs','utf8');
const handler=(await readFile('member-backend/handler.mjs','utf8')).replace(/^import \{validEntry,isRecordId\}.*\n/m,'');
const extra=mode==='preview'? `
const PREVIEW_ORIGIN="https://stork-members-test.masakikono-portfolio.pages.dev";
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.origin!==PREVIEW_ORIGIN)return response({error:"unavailable"},404);
 if(url.pathname.startsWith("/api/members/"))return onRequest({request,env});
 let c;try{c=config(env,url.origin);}catch{return response({error:"unavailable"},503);}
 const s=await open(c,"session",cookies(request)[SESSION]);
 if(!s)return new Response('<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>STORK COFFEE private test</title><main><h1>STORK COFFEE</h1><p>会員機能のテスト環境です。許可済みGoogleテストアカウントでログインしてください。</p><a href="/api/members/login">Googleでログイン / Sign in with Google</a></main>',{headers:{...baseHeaders,"Content-Type":"text/html; charset=utf-8","X-Robots-Tag":"noindex, nofollow"}});
 if(request.headers.get("Sec-Fetch-Dest")==="document"&&!(await auth(c,request)))return redirect(PREVIEW_ORIGIN+"/api/members/login",[cookie(SESSION,"",0)]);
 const r=await env.ASSETS.fetch(request);const headers=new Headers(r.headers);headers.set("Cache-Control","private, no-store");headers.set("X-Robots-Tag","noindex, nofollow");return new Response(r.body,{status:r.status,headers});
}};
`: `
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname.startsWith("/api/members/"))return onRequest({request,env});
 return env.ASSETS.fetch(request);
}};
`;
await writeFile('out/_worker.js',model+'\n'+handler+'\n'+extra);
await writeFile('out/_routes.json',JSON.stringify({version:1,include:[mode==='preview'?'/*':'/api/members/*'],exclude:[]}));
