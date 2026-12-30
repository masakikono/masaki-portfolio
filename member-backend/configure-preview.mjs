// Invoked ONLY by the dedicated preview workflow. No privileged Supabase keys.
import {randomBytes} from 'node:crypto';
const account=process.env.CLOUDFLARE_ACCOUNT_ID, token=process.env.CLOUDFLARE_API_TOKEN;
if(!account||!token)throw Error('Missing scoped Pages credentials');
if(!/^[0-9a-f]{32}$/i.test(account))throw Error('CLOUDFLARE_ACCOUNT_ID must be exactly 32 hexadecimal characters; no whitespace or URL');
if(/\s/.test(token)||token.length<20)throw Error('CLOUDFLARE_API_TOKEN has whitespace or is not a complete token');
const base='https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(account);
const req=async(path,method='GET',body)=>{
 const r=await fetch(base+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 const x=await r.json().catch(()=>null);
 if(!r.ok||!x?.success){const codes=(Array.isArray(x?.errors)?x.errors:[]).map(e=>e?.code).filter(Number.isInteger).join(',');throw Error('Cloudflare returned '+r.status+' for '+path+'; API error codes: '+(codes||'none'));}
 return x.result;
};
if(process.env.GITHUB_REF!=='refs/heads/stork-members-test')throw Error('Not preview branch');
const projectPath='/pages/projects/masakikono-portfolio';
let project;
try{project=await req(projectPath);}catch(error){
 // Read-only diagnosis. Never log account IDs, credentials, or arbitrary API response messages.
 const r=await fetch(base+projectPath,{headers:{Authorization:'Bearer '+token}});
 const x=await r.json().catch(()=>null);
 const msg=(Array.isArray(x?.errors)?x.errors:[]).map(e=>String(e?.message??'')).join(' ').toLowerCase();
 const tags=['account token','account-owned','account owned','user token','not supported','not allowed','not authorized','permission','project not found','does not exist','not found','invalid','authentication','access','token','account','project'].filter(t=>msg.includes(t));
 console.log('Cloudflare error category: '+(tags.join(', ')||'unknown'));
 const list=await fetch(base+'/pages/projects',{headers:{Authorization:'Bearer '+token}});
 const data=await list.json().catch(()=>null);
 console.log('Pages list HTTP '+list.status+'; target present: '+(Array.isArray(data?.result)?data.result.some(p=>p?.name==='masakikono-portfolio'):'unknown'));
 if(Array.isArray(data?.errors))console.log('Pages list error codes: '+data.errors.map(e=>e?.code).filter(Number.isInteger).join(','));
 throw error;
}
if(project.production_branch!=='main')throw Error('Unexpected Pages production branch; stopping');
const preview=project.deployment_configs?.preview;
if(!preview)throw Error('No preview environment configured');
const existing=preview.env_vars??{};
const expected={
 MEMBER_ENABLED:{type:'plain_text',value:'true'},
 MEMBER_ORIGIN:{type:'plain_text',value:'https://stork-members-test.masakikono-portfolio.pages.dev'},
 SUPABASE_URL:{type:'plain_text',value:'https://feuiavhhkflpfustymeo.supabase.co'},
 // A publishable key is intentionally public and subject to RLS. Never use service_role.
 SUPABASE_PUBLISHABLE_KEY:{type:'plain_text',value:'sb_publishable_ihX5aQJx9OOfY0zegRxBZg_Vw2yprTs'}
};
for(const [key,value] of Object.entries(expected)){if(existing[key]&&existing[key].value!==value.value)throw Error('Existing preview setting conflict: '+key)}
if(existing.MEMBER_SESSION_KEY&&existing.MEMBER_SESSION_KEY.type!=='secret_text')throw Error('Session key is not secret');
// Do not upload anything if account billing is unknown or indicates paid Workers.
const subscriptions=await req('/subscriptions');
if(!Array.isArray(subscriptions))throw Error('Cannot verify free billing');
for(const subscription of subscriptions){
 const desc=JSON.stringify({id:subscription.rate_plan?.id,name:subscription.rate_plan?.public_name,components:subscription.component_values?.map(x=>x.name)}).toLowerCase();
 if(desc.includes('worker')&&(Number(subscription.price)>0||/paid|standard|unbound|bundled/.test(desc)))throw Error('Paid Workers plan detected');
}
if(!existing.MEMBER_SESSION_KEY)expected.MEMBER_SESSION_KEY={type:'secret_text',value:randomBytes(32).toString('base64url')};
await req(projectPath,'PATCH',{deployment_configs:{preview:{env_vars:expected,fail_open:false}}});
console.log('Preview bindings configured; no production settings changed.');
