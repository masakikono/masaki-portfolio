"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { coffeeGuides, guideUrl } from "@/lib/coffee-guides";

export default function CoffeeGuideList() {
  const {lang} = useLanguage(), ja=lang==="ja";
  return <section aria-label={ja?"コーヒー実践ガイド":"Coffee brewing guides"} className="w-full max-w-6xl mx-auto mb-10">
    <h2 className="text-2xl font-light text-foreground mb-5">{ja?"コーヒー実践ガイド":"Coffee brewing guides"}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{coffeeGuides.map(guide=><Link href={guideUrl(guide.slug)} key={guide.slug} className="rounded-2xl p-6 bg-panel border border-border hover:border-accent focus-visible:outline-2 focus-visible:outline-accent flex flex-col">
      <h3 className="text-lg text-foreground mb-3">{guide[lang].title}</h3><p className="text-sm text-muted leading-relaxed mb-5">{guide[lang].description}</p><span className="text-sm text-accent mt-auto">{ja?"ガイドを読む":"Read guide"} →</span>
    </Link>)}</div>
  </section>;
}
