import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {locales,categories,labels,published,affiliateUrl,type Locale,type Category,type Article} from "@/lib/lab";
type Props={params:Promise<{locale:string;parts?:string[]}>};
type Resolved = {l:Locale;kind:string;category?:Category;article?:Article};
function resolve(locale:string,parts:string[]=[]):Resolved{
 if(!locales.includes(locale as Locale)) notFound();
 const l=locale as Locale;
 const [first,second]=parts;
 if(parts.length===0)return {l,kind:"index"};
 if(parts.length===2 && first==="category" && categories.includes(second as Category))return {l,kind:"category",category:second as Category};
 if(parts.length===1 && ["disclosure","editorial-policy"].includes(first))return {l,kind:first};
 const article=parts.length===1?published(l).find(a=>a.slug===first):undefined;
 if(article)return {l,kind:"article",article};
 notFound();
}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {locale,parts=[]}=await params;const r=resolve(locale,parts);
 const path="/lab/"+locale+(parts.length?"/"+parts.join("/"):"");
 const title=r.article?.translations[r.l]?.title??"STORK COFFEE LAB";
 const languages:Record<string,string>={};
 for(const l of locales)if(!r.article||r.article.translations[l])languages[l]="/lab/"+l+(parts.length?"/"+parts.join("/"):"");
 return {title,description:r.article?.translations[r.l]?.description,alternates:{canonical:path,languages},robots:{index:false,follow:false}};
}
export default async function Page({params}:Props){
 const {locale,parts=[]}=await params;const r=resolve(locale,parts);const l=r.l,ja=l==="ja",base="/lab/"+l,other=ja?"en":"ja";
 const title=r.kind==="category"?labels[r.category!][l]:r.kind==="disclosure"?(ja?"広告開示":"Affiliate disclosure"):r.kind==="editorial-policy"?(ja?"編集方針":"Editorial policy"):r.article?.translations[l]?.title??"STORK COFFEE LAB";
 const a=r.article?.translations[l];
 return <div lang={l} className="space-y-10"><nav aria-label={ja?"LABナビゲーション":"Lab navigation"} className="flex flex-wrap gap-4 text-sm text-slate-300"><Link href={base}>STORK COFFEE LAB</Link>{(!r.article||r.article.translations[other])&&<Link href={"/lab/"+other+(parts.length?"/"+parts.join("/"):"")} hrefLang={other}>{ja?"English":"日本語"}</Link>}</nav><h1 className="text-4xl font-semibold text-[#daa520]">{title}</h1>
 {r.kind==="disclosure"?<p>{ja?"現在、承認済みの広告リンクはありません。導入時は広告であることを明示します。":"No approved affiliate links are currently active. Sponsored links will be clearly disclosed."}</p>:r.kind==="editorial-policy"?<p>{ja?"実使用と公表仕様を区別し、根拠を確認します。提供・貸与・広告報酬は明示し、未確認の体験は記載しません。":"We distinguish firsthand experience from published specifications, verify sources and disclose gifts, loans and compensation."}</p>:a?<article className="space-y-5"><p>{a.description}</p><p>{a.publishedAt}</p>{a.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{r.article!.productIds.map(id=>{const url=affiliateUrl(id);return url?<p key={id}><a href={url} rel="sponsored noopener">{ja?"広告・購入リンク":"Sponsored purchase link"}</a></p>:null})}</article>:<><nav aria-label={ja?"カテゴリー":"Categories"} className="flex flex-wrap gap-3">{categories.map(c=><Link key={c} className="border border-slate-600 rounded px-4 py-2" href={base+"/category/"+c}>{labels[c][l]}</Link>)}</nav><section className="grid sm:grid-cols-2 gap-5">{published(l).filter(a=>!r.category||a.category===r.category).map(a=><Link key={a.slug} className="border border-slate-700 p-6 rounded" href={base+"/"+a.slug}><h2>{a.translations[l]!.title}</h2><p>{a.translations[l]!.description}</p></Link>)}</section>{!published(l).some(a=>!r.category||a.category===r.category)&&<p className="text-slate-300">{ja?"記事は準備中です。":"Articles are in preparation."}</p>}<Link className="underline" href="/coffee-tools">Coffee Tools</Link></>}
 <footer className="flex flex-wrap gap-5 border-t border-slate-700 pt-6 text-sm"><Link href={base+"/disclosure"}>{ja?"広告開示":"Affiliate disclosure"}</Link><Link href={base+"/editorial-policy"}>{ja?"編集方針":"Editorial policy"}</Link></footer></div>;
}
