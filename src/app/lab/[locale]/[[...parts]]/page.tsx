import Image from "next/image";
import LabBrew from "@/components/LabBrew";
import Link from "next/link";
import {notFound} from "next/navigation";
import {SITE_URL} from "@/lib/site-url";
import type {Metadata} from "next";
import {locales,categories,labels,published,affiliateUrl,products,relatedArticles,toolPaths,labIndexingEnabled,type Locale,type Category,type Article} from "@/lib/lab";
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
 return {title,description:r.article?.translations[r.l]?.description,alternates:{canonical:path,languages},robots:{index:labIndexingEnabled && !!r.article,follow:labIndexingEnabled && !!r.article}};
}
export default async function Page({params}:Props){
 const {locale,parts=[]}=await params;const r=resolve(locale,parts);const l=r.l,ja=l==="ja",base="/lab/"+l,other=ja?"en":"ja";
 const title=r.kind==="category"?labels[r.category!][l]:r.kind==="disclosure"?(ja?"広告開示":"Affiliate disclosure"):r.kind==="editorial-policy"?(ja?"編集方針":"Editorial policy"):r.article?.translations[l]?.title??"STORK COFFEE LAB";
 const a=r.article?.translations[l];
 const item=r.article;
 const links=item?.productIds.flatMap(id=>{const url=affiliateUrl(id);const product=products.find(p=>p.id===id);return url&&product?[{id,url,name:product.name}]:[]})??[];
 const canonical=SITE_URL+base+'/'+item?.slug;
 const schema=a&&item?[{"@context":"https://schema.org","@type":"Article",headline:a.title,description:a.description,datePublished:a.publishedAt,dateModified:a.updatedAt??a.publishedAt,inLanguage:l,author:{"@type":"Person",name:item.author??"Masaki Kono"},mainEntityOfPage:canonical},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{name:"STORK COFFEE LAB",item:SITE_URL+base},{name:labels[item.category][l],item:SITE_URL+base+"/category/"+item.category},{name:a.title,item:canonical}].map((x,i)=>({"@type":"ListItem",position:i+1,...x}))}]:null;
 return <div lang={l} className="space-y-10"><nav aria-label={ja?"LABナビゲーション":"Lab navigation"} className="flex flex-wrap justify-between gap-4 border-b border-[#142438] pb-5 text-sm text-[#50545A]"><Link href={base}>STORK COFFEE LAB</Link>{(!r.article||r.article.translations[other])&&<Link href={"/lab/"+other+(parts.length?"/"+parts.join("/"):"")} hrefLang={other}>{ja?"English":"日本語"}</Link>}</nav><h1 className="text-3xl md:text-5xl font-semibold leading-tight tracking-tight text-[#142438] break-words">{title}</h1>
 {r.kind==="disclosure"?<p>{ja?"広告リンクを掲載する場合は、広告であることを明示します。":"Sponsored links, when present, are clearly disclosed."}</p>:r.kind==="editorial-policy"?<p>{ja?"実使用と公表仕様を区別し、根拠を確認します。提供・貸与・広告報酬は明示し、未確認の体験は記載しません。":"We distinguish firsthand experience from published specifications, verify sources and disclose gifts, loans and compensation."}</p>:a?<article className="space-y-7 max-w-3xl leading-[1.9] [&_h2]:text-[#142438] [&_a]:underline-offset-4">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
 <nav aria-label={ja?"パンくず":"Breadcrumb"}><Link href={base+"/category/"+item!.category}>{labels[item!.category][l]}</Link></nav>
 <p>{a.description}</p>{a.image&&/^\/lab-media\/[a-zA-Z0-9_-]+\.(svg|webp|png|jpg)$/.test(a.image.src)&&a.image.width>0&&a.image.height>0&&<figure className="space-y-2"><Image unoptimized src={a.image.src} alt={a.image.alt} width={a.image.width} height={a.image.height} className="h-auto w-full"/><figcaption className="text-sm text-[#50545A]">{a.image.caption}</figcaption></figure>}<p>{item!.author??"Masaki Kono"} · <time dateTime={a.publishedAt}>{a.publishedAt}</time>{a.updatedAt&&<> · {ja?"更新":"Updated"} <time dateTime={a.updatedAt}>{a.updatedAt}</time></>}</p>
 {(links.length>0||item!.disclosure)&&<aside className="border border-[#9CA3AF] p-4 rounded"><p>{links.length>0?(ja?"広告：購入により報酬を受け取る場合があります。":"Advertising: we may earn a commission from purchases."):""}</p><p>{item!.disclosure}</p><Link className="underline" href={base+"/disclosure"}>{ja?"広告開示":"Affiliate disclosure"}</Link></aside>}
 {a.sections?.length ? <nav aria-label={ja?"目次":"Contents"} className="rounded border border-[#9CA3AF] p-4"><h2>{ja?"目次":"Contents"}</h2>{a.sections.map((s,i)=><p key={i}><a className="underline" href={"#section-"+i}>{s.heading}</a></p>)}</nav>:null}{a.experience&&<p>{a.experience}</p>}{a.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{a.sections?.map((s,i)=><section key={i} className="space-y-3"><h2 id={"section-"+i} className="scroll-mt-24 text-xl font-semibold">{s.heading}</h2><p>{s.body}</p>{s.table&&<div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr>{s.table.headers.map((h,j)=><th key={j} scope="col" className="p-2 text-left">{h}</th>)}</tr></thead><tbody>{s.table.rows.map((row,j)=><tr key={j}>{row.map((v,k)=><td key={k} className="p-2 border-t border-[#DDDCD6]">{v}</td>)}</tr>)}</tbody></table></div>}</section>)}{item!.brewCalculator&&<LabBrew locale={l}/>}
 {[{title:ja?"メリット":"Pros",values:a.pros},{title:ja?"デメリット":"Cons",values:a.cons}].map(g=>g.values?.length?<section key={g.title}><h2 className="text-xl font-semibold">{g.title}</h2><ul className="list-disc pl-6">{g.values.map((v,i)=><li key={i}>{v}</li>)}</ul></section>:null)}
 {links.map(x=><p key={x.id}><a className="underline" href={x.url} rel="sponsored noopener">{ja?"広告・購入リンク":"Sponsored purchase link"}: {x.name}</a></p>)}
 {a.sources?.length?<section><h2>{ja?"参考資料":"Sources"}</h2>{a.sources.map((s,i)=>s.url.startsWith("https://")?<p key={i}><a className="underline" href={s.url}>{s.label}</a></p>:null)}</section>:null}
 <section><h2>{ja?"関連記事":"Related articles"}</h2>{relatedArticles(item!,l).map(b=><p key={b.slug}><Link className="underline" href={base+"/"+b.slug}>{b.translations[l]!.title}</Link></p>)}</section>
 <section><h2>{ja?"関連ツール":"Coffee tools"}</h2>{(item!.toolPaths??["/coffee-tools"]).filter(p=>toolPaths.includes(p)).map(p=><p key={p}><Link className="underline" href={p}>{({"/bench":"EY Calculator","/brew-advisor":"Brew Advisor","/roast-timer":"Roast Timer","/coffee-tools":"Coffee Tools"} as Record<string,string>)[p]}</Link></p>)}</section>
 </article>:<><nav aria-label={ja?"カテゴリー":"Categories"} className="flex flex-wrap gap-3">{categories.map(c=><Link key={c} className="border border-[#9CA3AF] rounded px-4 py-2" href={base+"/category/"+c}>{labels[c][l]}</Link>)}</nav><section className="grid sm:grid-cols-2 gap-5">{published(l).filter(a=>!r.category||a.category===r.category).map(a=><Link key={a.slug} className="border-t border-[#142438] bg-white p-6 hover:bg-[#F0EFE9]" href={base+"/"+a.slug}><h2 className="text-xl font-semibold text-[#142438] mb-3">{a.translations[l]!.title}</h2><p>{a.translations[l]!.description}</p></Link>)}</section>{!published(l).some(a=>!r.category||a.category===r.category)&&<p className="text-[#50545A]">{ja?"記事は準備中です。":"Articles are in preparation."}</p>}<Link className="underline" href="/coffee-tools">Coffee Tools</Link></>}
 <footer className="flex flex-wrap gap-5 border-t border-[#142438] pt-6 text-sm"><Link href={base+"/disclosure"}>{ja?"広告開示":"Affiliate disclosure"}</Link><Link href={base+"/editorial-policy"}>{ja?"編集方針":"Editorial policy"}</Link></footer></div>;
}
