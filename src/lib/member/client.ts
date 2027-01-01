import { validEntry, MAX_RECORDS, type Entry, type Saved } from "./model.mjs";
export const demo = process.env.NEXT_PUBLIC_MEMBER_MODE === "demo";
export const membersEnabled = demo || process.env.NEXT_PUBLIC_MEMBER_MODE === "live";
export const MEMBER_SESSION_EVENT = "stork:member-session-change";
const notifySessionChange=()=>window.dispatchEvent(new Event(MEMBER_SESSION_EVENT));
type Session = {signedIn:boolean; email?:string; subscribed:boolean};
type DemoStore = {signedIn:boolean; subscribed:boolean; records:Saved[]};
const key="stork-test-demo-v1";
function readDemo():DemoStore{
  const raw=sessionStorage.getItem(key);
  if(!raw)return {signedIn:false,subscribed:false,records:[]};
  const x=JSON.parse(raw) as DemoStore;
  if(!Array.isArray(x.records)||typeof x.signedIn!=="boolean"||typeof x.subscribed!=="boolean")throw Error("demo");
  return x;
}
function writeDemo(x:DemoStore){sessionStorage.setItem(key,JSON.stringify(x));}
async function api<T>(path:string, method="GET", body?:unknown):Promise<T>{
  const r=await fetch("/api/members/"+path,{method,credentials:"same-origin",cache:"no-store",headers:{"Accept":"application/json",...(body===undefined?{}:{"Content-Type":"application/json"})},...(body===undefined?{}:{body:JSON.stringify(body)})});
  if(!r.ok)throw Error(r.status===401?"login":r.status===409?"limit":"unavailable");
  return r.json() as Promise<T>;
}
export async function getSession():Promise<Session>{
  if(!membersEnabled)return {signedIn:false,subscribed:false};
  if(!demo)return api<Session>("session");
  const d=readDemo();return {signedIn:d.signedIn,subscribed:d.subscribed,...(d.signedIn?{email:"demo@example.invalid"}:{})};
}
export async function getAdGuest():Promise<boolean>{
  if(!membersEnabled)return false;
  if(demo)return !readDemo().signedIn;
  const state=await api<{guest?:unknown}>("ad-state");
  return state.guest===true;
}
export async function login(){
  if(!demo){window.location.assign("/api/members/login");return;}
  const d=readDemo();writeDemo({...d,signedIn:true});notifySessionChange();
}
function requireDemo(){const d=readDemo();if(!d.signedIn)throw Error("login");return d;}
export async function logout(){
  if(!demo){try{await api("logout","POST",{});}finally{notifySessionChange();}return;}
  const d=requireDemo();writeDemo({...d,signedIn:false});notifySessionChange();
}
export async function listRecords():Promise<Saved[]>{
  if(!demo)return api<Saved[]>("records");
  return requireDemo().records;
}
export async function saveEntry(entry:Entry){
  const v=validEntry(entry);
  if(!demo){await api("records","POST",v);return;}
  const d=requireDemo();
  if(d.records.some(x=>x.id===v.id))return;
  if(d.records.length>=MAX_RECORDS)throw Error("limit");
  writeDemo({...d,records:[{...v,created_at:new Date().toISOString()},...d.records]});
}
export async function deleteEntry(id:string){
  if(!demo){await api("record","DELETE",{id});return;}
  const d=requireDemo();writeDemo({...d,records:d.records.filter(x=>x.id!==id)});
}
export async function setSubscription(subscribed:boolean){
  if(!demo){await api("subscription","POST",{subscribed});return;}
  const d=requireDemo();writeDemo({...d,subscribed});
}
export async function deleteAccount(){
  if(!demo){try{await api("account","DELETE",{confirm:true});}finally{notifySessionChange();}return;}
  requireDemo();sessionStorage.removeItem(key);notifySessionChange();
}
