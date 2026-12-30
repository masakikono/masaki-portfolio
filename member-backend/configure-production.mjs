// Production Cloudflare Pages only. Never changes billing configuration.
import { randomBytes } from 'node:crypto';
const account=process.env.CLOUDFLARE_ACCOUNT_ID,token=process.env.CLOUDFLARE_API_TOKEN;
if(process.env.GITHUB_REF!=='refs/heads/master')throw Error('Not production branch');
if(!/^[0-9a-f]{32}$/i.test(account??'')||!token||/\s/.test(token))throw Error('Missing or invalid scoped Cloudflare credentials');
const base='https://api.cloudflare.com/client/v4/accounts/'+account;
const req=async(path,method='GET',body)=>{
 const r=await fetch(base+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 const x=await r.json().catch(()=>null);
 if(!r.ok||!x?.success)throw Error('Cloudflare '+method+' '+r.status+'; codes: '+(Array.isArray(x?.errors)?x.errors.map(e=>e?.code).filter(Number.isInteger).join(','):'none'));
 return x.result;
};
const path='/pages/projects/masakikono-portfolio';
const project=await req(path);
if(project.production_branch!=='main'||project.deployment_configs?.production?.fail_open!==false||project.deployment_configs?.preview?.fail_open!==false)throw Error('Production and preview fail-closed not verified');
const subscriptions=await req('/subscriptions');
if(!Array.isArray(subscriptions))throw Error('Cannot verify free billing');
for(const item of subscriptions){
 const desc=JSON.stringify({id:item.rate_plan?.id,name:item.rate_plan?.public_name,components:item.component_values?.map(x=>x.name)}).toLowerCase();
 if(desc.includes('worker')&&(Number(item.price)>0||/paid|standard|unbound|bundled/.test(desc)))throw Error('Paid Workers plan detected');
}
const existing=project.deployment_configs.production.env_vars??{};
const bindings={
 MEMBER_ENABLED:{type:'plain_text',value:'true'},
 MEMBER_ORIGIN:{type:'plain_text',value:'https://masakikono-portfolio.pages.dev'},
 SUPABASE_URL:{type:'plain_text',value:'https://feuiavhhkflpfustymeo.supabase.co'},
 SUPABASE_PUBLISHABLE_KEY:{type:'plain_text',value:'sb_publishable_ihX5aQJx9OOfY0zegRxBZg_Vw2yprTs'}
};
const changes={};
for(const [key,value] of Object.entries(bindings)){
 if(existing[key]&&(existing[key].type!==value.type||existing[key].value!==value.value))throw Error('Conflicting production binding '+key);
 if(!existing[key])changes[key]=value;
}
if(existing.MEMBER_SESSION_KEY&&existing.MEMBER_SESSION_KEY.type!=='secret_text')throw Error('Production session key is not secret');
if(!existing.MEMBER_SESSION_KEY)changes.MEMBER_SESSION_KEY={type:'secret_text',value:randomBytes(32).toString('base64url')};
if(Object.keys(changes).length)await req(path,'PATCH',{deployment_configs:{production:{env_vars:changes}}});
const updated=await req(path);
const prod=updated.deployment_configs?.production;
if(prod?.fail_open!==false||updated.deployment_configs?.preview?.fail_open!==false||prod?.env_vars?.MEMBER_SESSION_KEY?.type!=='secret_text')throw Error('Production safety configuration not verified');
for(const [key,value] of Object.entries(bindings))if(prod.env_vars[key]?.value!==value.value||prod.env_vars[key]?.type!==value.type)throw Error('Missing production binding '+key);
console.log('Production free-plan guard, isolated session key and fail-closed settings confirmed.');
