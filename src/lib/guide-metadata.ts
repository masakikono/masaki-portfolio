import type { Metadata } from "next";
import type { CoffeeGuide } from "./coffee-guides";
import { canonicalOrigin, guideAlternates, guidePath } from "./seo.mjs";
export function guideMetadata(guide:CoffeeGuide, lang:"ja"|"en"):Metadata {
  const copy=guide[lang];
  return {title:copy.title,description:copy.description,alternates:guideAlternates(guide.slug,lang),
    openGraph:{type:"article",title:copy.title,description:copy.description,url:guidePath(guide.slug,lang),locale:lang==="ja"?"ja_JP":"en_US"}};
}
export function guideJsonLd(guide:CoffeeGuide,lang:"ja"|"en") {
  return JSON.stringify({"@context":"https://schema.org","@type":"Article",
    headline:guide[lang].title,description:guide[lang].description,inLanguage:lang,
    publisher:{"@type":"Organization",name:"STORK COFFEE"},mainEntityOfPage:canonicalOrigin+guidePath(guide.slug,lang)
  }).replace(/</g,"\\u003c");
}
