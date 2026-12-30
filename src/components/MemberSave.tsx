"use client";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { getSession, saveEntry, membersEnabled, demo } from "@/lib/member/client";
import type { Entry } from "@/lib/member/model.mjs";
export default function MemberSave({entry,disabled=false}:{entry:()=>Entry;disabled?:boolean}){
 const {lang}=useLanguage(),ja=lang==="ja",t=(j:string,e:string)=>ja?j:e;
 const [status,setStatus]=useState(""),[busy,setBusy]=useState(false),[needLogin,setNeedLogin]=useState(false);
 if(!membersEnabled)return null;
 async function save(){setBusy(true);setStatus("");setNeedLogin(false);try{
  if(!(await getSession()).signedIn){setNeedLogin(true);return;}
  await saveEntry(entry());setStatus(t(demo?"テスト記録を保存しました":"マイページに保存しました",demo?"Test record saved":"Saved to your account"));
 }catch{setStatus(t("保存できませんでした。入力・ログイン状態・保存上限を確認してください。","Could not save. Check inputs, session and storage limit."));}finally{setBusy(false);}}
 return <div className="my-3 flex flex-wrap gap-3 items-center">
  <button type="button" disabled={disabled||busy} onClick={save} className="rounded-lg border border-[#daa520]/55 px-4 py-2.5 text-sm text-[#daa520] hover:bg-[#daa520]/10 disabled:opacity-40">{t("マイページに保存","Save to my journal")}</button>
  {needLogin&&<Link href="/members" className="text-[#daa520] underline text-sm">{t("ログインしてから保存できます","Sign in to save records")}</Link>}
  {status&&<p role="status" className="text-sm text-neutral-300">{status}</p>}
 </div>
}
