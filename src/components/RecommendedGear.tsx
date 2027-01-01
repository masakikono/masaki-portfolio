"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Coffee } from "lucide-react";
import { guidePath } from "@/lib/seo.mjs";
import { useLanguage } from "@/context/LanguageContext";
import { demo, getAdGuest, membersEnabled, MEMBER_SESSION_EVENT } from "@/lib/member/client";
import { productionOrigin, rakutenUrl, showRakuten } from "@/lib/gear/rakuten.mjs";
import { gearCatalog, silkDisclosure, type GearId } from "@/lib/gear/catalog";
export const gearEnabled = ["live","preview"].includes(process.env.NEXT_PUBLIC_GEAR_MODE ?? "");
const mode = process.env.NEXT_PUBLIC_GEAR_MODE;
const links: Record<string, unknown> = JSON.parse(process.env.NEXT_PUBLIC_RAKUTEN_LINKS || "{}");
type Lang = "ja" | "en";
type Session = {signedIn:boolean;origin:string} | null;
function useGearSession() {
  const [session,setSession] = useState<Session>(null);
  useEffect(()=>{
    if(!gearEnabled || !membersEnabled) return;
    let disposed=false, version=0;
    const refresh=()=>{
      const current=++version;
      setSession(null);
      if(document.visibilityState==="hidden") return;
      void getAdGuest().then(guest=>{
        if(!disposed && version===current)
          setSession({signedIn:!guest,origin:window.location.origin});
      }).catch(()=>{if(!disposed && version===current)setSession(null);});
    };
    refresh();
    window.addEventListener("focus",refresh);
    window.addEventListener("pageshow",refresh);
    window.addEventListener(MEMBER_SESSION_EVENT,refresh);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{
      disposed=true;
      window.removeEventListener("focus",refresh);
      window.removeEventListener("pageshow",refresh);
      window.removeEventListener(MEMBER_SESSION_EVENT,refresh);
      document.removeEventListener("visibilitychange",refresh);
    };
  },[]);
  return session;
}
const adDisclosure = {ja:"広告（PR）：楽天アフィリエイトを利用しています。リンク経由の購入で運営者が報酬を受け取る場合があります。",en:"Advertisement: Rakuten affiliate links. The site owner may receive a commission on purchases made through these links."};
function Offer({id,lang,session,preview=false}:{id:GearId;lang:Lang;session:Session;preview?:boolean}){
  const ja=lang==="ja";
  const url=rakutenUrl(id,links[id]);
  if(!showRakuten({mode:preview?"preview":mode,demo:preview||demo,membersEnabled:preview||membersEnabled,origin:session?.origin??"",signedIn:session?.signedIn??null,id,url}))return null;
  return <div data-affiliate-placement className="mt-5 pt-4 border-t border-border [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center [&>a]:rounded-xl [&>a]:bg-action [&>a]:text-on-action [&>a]:px-4 [&>a]:py-2 [&>a]:text-sm [&>a:hover]:bg-action-hover">
    <p className="text-xs text-muted leading-relaxed mb-3">{adDisclosure[lang]}</p>
    {preview||mode==="preview"?<span className="inline-flex min-h-11 items-center px-4 py-2 border border-border rounded-xl text-sm text-muted">{ja?"楽天市場で見る（確認用・無効）":"View on Rakuten (preview only)"}</span>:
      url&&<a href={url} target="_blank" rel="nofollow sponsored noopener" style={{wordWrap:"break-word"}}>{ja?"楽天市場で商品を見る":"View on Rakuten Japan"}</a>}
  </div>;
}
export function GearOverviewView({lang,session,preview=false}:{lang:Lang;session:Session;preview?:boolean}){
  const ja=lang==="ja";
  return <main className="flex-1 bg-page pt-28 pb-24 px-6 text-foreground">
    <div className="max-w-5xl mx-auto">
      <Link href="/coffee-tools" className="inline-flex min-h-11 items-center text-sm text-accent underline underline-offset-4">{ja?"コーヒーツールに戻る":"Back to Coffee Tools"}</Link>
      <header className="mt-8 mb-10 border-b border-border pb-8">
        <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">{ja?"おすすめの抽出器具":"Recommended brewing gear"}</h1>
        <p className="max-w-2xl text-muted leading-relaxed">{ja?"マサキが選ぶ4つのコーヒー抽出器具。抽出方法や目的に合わせて選び、実践ガイドから次の一杯を改善しましょう。":"Four brewers selected by Masaki. Choose by brewing method and use the practical guides to improve your next cup."}</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {gearCatalog.map(item=><article key={item.id} className="flex flex-col rounded-2xl border border-border bg-panel p-6 md:p-8">
          <div className="flex gap-3 items-center mb-5"><span className="rounded-xl bg-accent/10 text-accent p-3"><Coffee size={24} strokeWidth={1.5} aria-hidden="true"/></span><span className="text-xs text-accent">{ja?item.typeJa:item.typeEn}</span></div>
          <h2 className="text-2xl font-light mb-3">{item.name}</h2>
          <p className="text-sm text-muted leading-relaxed mb-4">{item[lang]}</p>
          {item.id==="silk"&&<p className="text-xs text-muted leading-relaxed mb-4">{silkDisclosure[lang]}</p>}
          <a href={guidePath(item.slug,lang)} className="mt-auto inline-flex items-center gap-2 min-h-11 text-sm text-accent underline underline-offset-4">{ja?"実践ガイドを読む":"Read the brewing guide"}<ArrowUpRight size={15} aria-hidden="true"/></a>
          <Offer id={item.id} lang={lang} session={session} preview={preview}/>
        </article>)}
      </div>
      {session?.signedIn===false&&<p className="text-sm text-muted mt-7">{ja?"無料会員なら広告リンクを非表示にでき、記録も保存できます。":"Free members can hide affiliate links and save their records."} <Link href="/members" className="text-accent underline underline-offset-4">{ja?"無料会員登録":"Free membership"}</Link></p>}
    </div>
  </main>;
}
export function GearOverview(){
  const {lang}=useLanguage();
  const session=useGearSession();
  return <GearOverviewView lang={lang} session={session}/>;
}
export function GearEntry(){
  const {lang}=useLanguage();
  if(!gearEnabled)return null;
  return <Link href="/coffee-tools/gear" className="group mb-8 flex items-center justify-between gap-5 rounded-2xl border border-border bg-panel p-6 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent">
    <div><h2 className="text-xl text-foreground font-light mb-2">{lang==="ja"?"おすすめの抽出器具":"Recommended brewing gear"}</h2><p className="text-sm text-muted">{lang==="ja"?"4つの抽出器具と選び方、実践ガイド。":"Four brewers, how to choose, and practical guides."}</p></div>
    <ArrowUpRight className="text-accent shrink-0" size={22} aria-hidden="true"/>
  </Link>;
}
export function GearAd({ids,tool=false}:{ids:readonly GearId[];tool?:boolean}){
  const {lang}=useLanguage();
  const session=useGearSession();
  if(!gearEnabled||session?.signedIn!==false||!session||!(session.origin===productionOrigin||demo))return null;
  const selected=gearCatalog.filter(g=>ids.includes(g.id)&&showRakuten({mode,demo,membersEnabled,origin:session.origin,signedIn:session.signedIn,id:g.id,url:rakutenUrl(g.id,links[g.id])}));
  if(!selected.length)return null;
  return <section className={(tool?"mx-auto max-w-3xl mb-12 w-[calc(100%_-_2.5rem)] ":"")+"mt-8 rounded-2xl border border-border bg-panel p-6"} aria-label={lang==="ja"?"関連器具の広告":"Related gear advertisements"}>
    <h2 className="text-xl font-light">{lang==="ja"?"関連する抽出器具":"Related brewing gear"}</h2>
    {selected.map(g=><div key={g.id} className="mt-5"><h3 className="text-base">{g.name}</h3><Offer id={g.id} lang={lang} session={session}/></div>)}
    <p className="mt-5 text-xs text-muted">{lang==="ja"?"無料会員になると広告リンクが非表示になります。":"Affiliate links are hidden for free members."} <a href="/members" className="text-accent underline">{lang==="ja"?"無料会員登録":"Join free"}</a></p>
  </section>;
}
