"use client";
import { GearAd } from "@/components/RecommendedGear";
import { gearCatalog, silkDisclosure } from "@/lib/gear/catalog";
import { coffeeGuides, guideUrl, type CoffeeGuide } from "@/lib/coffee-guides";

export default function CoffeeGuideArticle({guide,locale}:{guide:CoffeeGuide;locale:"ja"|"en"}) {
  const lang=locale, copy=guide[lang], ja=lang==="ja";
  const related = coffeeGuides.filter(g=>g.slug!==guide.slug).sort((a,b)=>Number(b.tools.some(t=>guide.tools.some(k=>k.href===t.href)))-Number(a.tools.some(t=>guide.tools.some(k=>k.href===t.href)))).slice(0,3);
  const gear = gearCatalog.find(item=>item.slug===guide.slug);
  return <main className="bg-page px-6 pt-28 pb-20 flex-1">
    <article lang={lang} className="max-w-3xl mx-auto text-foreground">
      <a href="/insights" className="inline-flex items-center min-h-11 text-sm text-accent underline underline-offset-4">{ja?"記事一覧に戻る":"Back to insights"}</a>
      <a href={guideUrl(guide.slug,ja?"en":"ja")} hrefLang={ja?"en":"ja"} className="ml-4 inline-flex items-center min-h-11 text-sm text-accent underline underline-offset-4">{ja?"English":"日本語"}</a>
      <header className="mt-8 mb-12 border-b border-border pb-8">
        <p className="text-xs tracking-widest text-accent mb-4">STORK COFFEE</p>
        <h1 className="text-3xl md:text-5xl font-light leading-tight">{copy.title}</h1>
        <p className="mt-5 text-muted leading-relaxed">{copy.description}</p>
      </header>
      {gear?.id==="silk"&&<p className="text-xs text-muted mb-8 leading-relaxed">{silkDisclosure[lang]}</p>}
      <div className="space-y-10">
        {copy.sections.map(section=><section key={section.title}><h2 className="text-xl md:text-2xl mb-4">{section.title}</h2><p className="text-muted leading-loose">{section.body}</p></section>)}
      </div>
      <section className="mt-12 rounded-2xl border border-border bg-panel p-6 md:p-8">
        <h2 className="text-xl mb-3">{ja?"次の一杯で試す":"Try it in your next brew"}</h2>
        <p className="text-muted leading-relaxed mb-5">{copy.exercise}</p>
        <div className="flex flex-wrap gap-3">{guide.tools.map(tool=><a key={tool.href} href={tool.href} className="inline-flex items-center min-h-11 rounded-xl bg-action text-on-action px-4 py-2 text-sm hover:bg-action-hover">{tool[lang]}</a>)}</div>
      </section>
      <p className="text-xs mt-8 text-muted leading-relaxed">{ja?"この記事は一般的な実践ガイドです。計算・レシピ例は実測データや公式レシピではありません。":"This is a general practical guide. Examples are not measured data or official recipes."}</p>
    {gear&&<GearAd ids={[gear.id]}/>}
      {guide.sources?.length ? <section className="mt-10 border-t border-border pt-6"><h2 className="text-lg mb-3">{ja?"参考資料":"References"}</h2><ul className="space-y-3 text-sm">{guide.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">{source[lang]}</a></li>)}</ul></section> : null}
      <section className="mt-10 border-t border-border pt-6"><h2 className="text-lg mb-3">{ja?"関連記事":"Related guides"}</h2><ul className="space-y-3 text-sm">{related.map(g=><li key={g.slug}><a href={guideUrl(g.slug,lang)} className="text-accent underline underline-offset-4">{g[lang].title}</a></li>)}</ul></section>
    </article>
  </main>;
}
