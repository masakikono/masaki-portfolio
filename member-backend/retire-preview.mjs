// Retire only the STORK test deployment. Never modify production configuration or billing.
if(process.env.GITHUB_REF!=='refs/heads/stork-members-test')throw Error('Wrong branch');
const account=process.env.CLOUDFLARE_ACCOUNT_ID,token=process.env.CLOUDFLARE_API_TOKEN;
if(!/^[0-9a-f]{32}$/i.test(account??'')||!token||/\s/.test(token))throw Error('Missing credentials');
const base='https://api.cloudflare.com/client/v4/accounts/'+account;
async function req(path,method='GET',body){
 const r=await fetch(base+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 const x=await r.json().catch(()=>null);
 if(!r.ok||!x?.success)throw Error('Cloudflare '+method+' '+r.status+'; codes: '+(x?.errors??[]).map(e=>e.code).filter(Number.isInteger).join(','));
 return x.result;
}
const path='/pages/projects/masakikono-portfolio';
const before=await req(path);
if(before.production_branch!=='main'||before.deployment_configs?.production?.fail_open!==false||before.deployment_configs?.preview?.fail_open!==false)throw Error('Unexpected configuration');
const subs=await req('/subscriptions');
if(!Array.isArray(subs))throw Error('Cannot verify free billing');
for(const s of subs){
 const d=JSON.stringify({id:s.rate_plan?.id,name:s.rate_plan?.public_name,components:s.component_values?.map(x=>x.name)}).toLowerCase();
 if(d.includes('worker')&&(Number(s.price)>0||/paid|standard|unbound|bundled/.test(d)))throw Error('Paid Workers plan detected');
}
await req(path,'PATCH',{deployment_configs:{preview:{env_vars:{MEMBER_ENABLED:{type:'plain_text',value:'false'}}}}});
const after=await req(path);
if(after.deployment_configs?.preview?.env_vars?.MEMBER_ENABLED?.value!=='false'||after.deployment_configs?.preview?.fail_open!==false||JSON.stringify(before.deployment_configs.production)!==JSON.stringify(after.deployment_configs.production))throw Error('Retirement configuration not confirmed');
console.log('Preview disabled, production unchanged, free-plan gate passed.');
