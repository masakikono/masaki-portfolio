export const locales = ["ja", "en"] as const;
export type Locale = typeof locales[number];
export const categories = ["equipment", "brewing", "roasting", "global-insights"] as const;
export type Category = typeof categories[number];
export const labels: Record<Category, Record<Locale,string>> = {
 equipment:{ja:"器具",en:"Equipment"}, brewing:{ja:"抽出",en:"Brewing"}, roasting:{ja:"焙煎",en:"Roasting"}, "global-insights":{ja:"海外コーヒー事情",en:"Global Insights"}
};
export type Article = {slug:string; category:Category; approved:boolean; translations:Partial<Record<Locale,{title:string; description:string; paragraphs:string[]; image?:{src:string;alt:string;caption:string;width:number;height:number}; sections?:{heading:string;body:string;table?:{headers:string[];rows:string[][]}}[]; publishedAt:string; updatedAt?:string; sources?:{label:string;url:string}[]; experience?:string; pros?:string[]; cons?:string[]}>>; productIds:string[]; brewCalculator?:boolean; author?:string; disclosure?:string; relatedSlugs?:string[]; toolPaths?:string[]};
export const articles: Article[] = [];
export type Product = {id:string; name:string; approved:boolean; affiliateUrl?:string};
export const products: Product[] = [];
export function published(locale:Locale) { return articles.filter(a=>a.approved && a.translations[locale]); }
export function affiliateUrl(id:string) {
 const p=products.find(p=>p.id===id && p.approved);
 if(!p?.affiliateUrl) return null;
 try { const u=new URL(p.affiliateUrl); return u.protocol==="https:" && !u.username && !u.password ? u.href:null; } catch { return null; }
}

// Indexing remains disabled until separately approved for production.
export const labIndexingEnabled = false;
export function labSitemapPaths(enabled=labIndexingEnabled) {
 return enabled ? locales.flatMap(l=>published(l).map(a=>({path:'/lab/'+l+'/'+a.slug,updatedAt:a.translations[l]!.updatedAt??a.translations[l]!.publishedAt}))) : [];
}
export function relatedArticles(a:Article,l:Locale){return published(l).filter(b=>b.slug!==a.slug&&(a.relatedSlugs?.includes(b.slug)||b.category===a.category)).slice(0,3);}
export const toolPaths = ['/bench','/brew-advisor','/roast-timer','/coffee-tools'];
