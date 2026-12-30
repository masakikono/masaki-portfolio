"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { demo, getSession, membersEnabled, MEMBER_SESSION_EVENT } from "@/lib/member/client";
import { affiliateUrl, showGear } from "@/lib/gear/visibility.mjs";
type Kind = "ey" | "roast" | "brew" | "cup";
const mode = process.env.NEXT_PUBLIC_GEAR_MODE;
const gear = {
 ey:{ja:"コーヒー用屈折計",en:"Coffee refractometer",detailJa:"TDSを測定し、抽出収率の計算に活用できます。",detailEn:"Measure TDS to calculate extraction yield.",url:process.env.NEXT_PUBLIC_GEAR_EY_URL},
 roast:{ja:"家庭用コーヒーロースター",en:"Home coffee roaster",detailJa:"焙煎時間と豆の変化を記録して、プロファイルを比較できます。",detailEn:"Track roast time and compare roast profiles.",url:process.env.NEXT_PUBLIC_GEAR_ROAST_URL},
 brew:{ja:"V60 Switch ドリッパー",en:"V60 Switch dripper",detailJa:"透過式と浸漬式の両方を試せる、抽出調整に便利な器具。",detailEn:"Try percolation and immersion brewing with one dripper.",url:process.env.NEXT_PUBLIC_GEAR_BREW_URL},
 cup:{ja:"カッピングスプーン",en:"Cupping spoon",detailJa:"複数のコーヒーを同じ条件で評価するための器具。",detailEn:"Taste and compare coffees under consistent conditions.",url:process.env.NEXT_PUBLIC_GEAR_CUP_URL},
} satisfies Record<Kind,{ja:string;en:string;detailJa:string;detailEn:string;url?:string}>;
export default function ToolGear({kind}:{kind:Kind}){
 const {lang}=useLanguage(),ja=lang==="ja";
 const [session,setSession]=useState<{signedIn:boolean;origin:string}|null>(null);
 const item=gear[kind], url=affiliateUrl(item.url);
 useEffect(()=>{
   if(!membersEnabled || (mode!=="live" && mode!=="preview")) return;
   let disposed=false,version=0;
   const refresh=()=>{
     const current=++version;
     void getSession().then(s=>{if(!disposed&&version===current&&typeof s.signedIn==="boolean")setSession({signedIn:s.signedIn,origin:window.location.origin});}).catch(()=>{if(!disposed&&version===current)setSession(null);});
   };
   const onChange=()=>{setSession(null);refresh();};
   refresh();
   window.addEventListener("focus",onChange);
   window.addEventListener("pageshow",onChange);
   window.addEventListener(MEMBER_SESSION_EVENT,onChange);
   return()=>{disposed=true;window.removeEventListener("focus",onChange);window.removeEventListener("pageshow",onChange);window.removeEventListener(MEMBER_SESSION_EVENT,onChange);};
 },[]);
 if(!showGear({mode,demo,membersEnabled,origin:session?.origin??"",signedIn:session?.signedIn??null,url}))return null;
 return <section aria-label={ja?"関連するコーヒー器具":"Related coffee gear"} className="w-full bg-[#050a15] px-5 pb-20 text-white">
  <div className="mx-auto max-w-3xl rounded-2xl border border-white/15 bg-[#0a1525] p-6 sm:p-8">
   <div className="flex flex-wrap items-center gap-3 justify-between mb-4">
    <h2 className="text-lg font-medium">{ja?"関連するコーヒー器具":"Related coffee gear"}</h2>
    <span className="text-xs text-neutral-300 border border-white/20 rounded px-2 py-1">{mode==="preview"?(ja?"広告表示の試作":"Ad layout preview"):(ja?"広告・アフィリエイト":"Ad · Affiliate link")}</span>
   </div>
   <p className="text-base text-white">{ja?item.ja:item.en}</p>
   <p className="text-sm leading-relaxed mt-2 text-neutral-300">{ja?item.detailJa:item.detailEn}</p>
   {mode==="live"&&url?<><a href={url} rel="sponsored noopener noreferrer" target="_blank" className="inline-flex mt-4 min-h-11 items-center rounded-lg border border-[#daa520]/60 text-[#daa520] px-4 text-sm hover:bg-[#daa520]/10">{ja?"Amazonで商品を見る":"View on Amazon"}</a><p className="mt-3 text-xs text-neutral-300">{ja?"Amazonのアソシエイトとして、STORK COFFEEは適格販売により収入を得ています。":"As an Amazon Associate, STORK COFFEE earns from qualifying purchases."}</p></>:<p className="mt-3 text-xs text-neutral-400">{ja?"正式な商品リンクは未登録です。":"Affiliate product link not configured."}</p>}
   <div className="mt-5 pt-4 border-t border-white/10 text-sm text-neutral-300">{ja?"無料会員になると広告を非表示にでき、記録も保存できます。":"Free membership hides ads and lets you save records."} <Link href="/members" className="text-[#daa520] underline underline-offset-4">{ja?"無料会員登録":"Create a free account"}</Link></div>
  </div>
 </section>;
}
