export const locales = ["ja", "en"] as const;
export type Locale = typeof locales[number];
export const categories = ["equipment", "brewing", "roasting", "global-insights"] as const;
export type Category = typeof categories[number];
export const labels: Record<Category, Record<Locale,string>> = {
 equipment:{ja:"器具",en:"Equipment"}, brewing:{ja:"抽出",en:"Brewing"}, roasting:{ja:"焙煎",en:"Roasting"}, "global-insights":{ja:"海外コーヒー事情",en:"Global Insights"}
};
export type Article = {slug:string; category:Category; approved:boolean; translations:Partial<Record<Locale,{title:string; description:string; paragraphs:string[]; publishedAt:string}>>; productIds:string[]};
export const articles: Article[] = [];
export type Product = {id:string; name:string; approved:boolean; affiliateUrl?:string};
export const products: Product[] = [];
export function published(locale:Locale) { return articles.filter(a=>a.approved && a.translations[locale]); }
export function affiliateUrl(id:string) {
 const p=products.find(p=>p.id===id && p.approved);
 if(!p?.affiliateUrl) return null;
 try { const u=new URL(p.affiliateUrl); return u.protocol==="https:" && !u.username && !u.password ? u.href:null; } catch { return null; }
}
