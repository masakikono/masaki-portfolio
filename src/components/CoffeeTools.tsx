"use client";

import Link from "next/link";
import { GearEntry } from "@/components/RecommendedGear";
import CoffeeGuideList from "@/components/CoffeeGuideList";
import { membersEnabled } from "@/lib/member/client";
import { ArrowUpRight, BookOpen, Calculator, Coffee, Timer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CoffeeTools() {
  const { lang } = useLanguage();
  const jp = lang === "ja";
  const tools = [
    {
      href: "/bench", icon: Calculator, number: "01", title: jp ? "EYカルキュレーター" : "EY Calculator",
      subtitle: "EXTRACTION YIELD",
      description: jp ? "粉量・抽出量・TDSから抽出収率（EY）を計算。日々の抽出調整に。" : "Calculate extraction yield from coffee dose, beverage weight and TDS to guide your brewing.",
    },
    {
      href: "/roast-timer", icon: Timer, number: "02", title: jp ? "焙煎タイマー" : "Roast Timer",
      subtitle: "DEVELOPMENT TIME RATIO",
      description: jp ? "1ハゼを記録し、焙煎時間とDTRをリアルタイムに確認。履歴保存とCSV出力にも対応。" : "Log first crack and track roast time and DTR live. Keep a local journal and export CSV.",
    },
    {
      href: "/brew-advisor", icon: Coffee, number: "03", title: jp ? "ハンドドリップ味の改善" : "Brew Taste Advisor",
      subtitle: "BREW TASTE ADVISOR",
      description: jp ? "味の感想、酸味・甘味・苦味、挽き目から、次の一杯で試す改善案を2〜3個提案。" : "Describe taste, flavor balance and grind to get 2–3 ideas for your next brew.",
    },
    {
      href: "/cup-journal", icon: BookOpen, number: "04",
      title: jp ? "カッピング記録" : "Cup Journal",
      subtitle: "CUPPING JOURNAL",
      description: jp ? "同じ豆の香味をロット・焙煎日ごとに記録して比較。端末内保存とCSV入出力に対応。" : "Record and compare sensory notes by lot and roast date. Save on this device and import or export CSV.",
    },
  ];

  return (
    <main className="flex-1 w-full bg-page pt-32 pb-40 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-16 md:mb-20">
          <p className="text-accent text-[10px] tracking-[0.28em] mb-5">MADE FOR THE CRAFT</p>
          <h1 className="text-4xl md:text-6xl text-foreground font-light tracking-tight mb-5">COFFEE TOOLS</h1>
          <p className="text-muted text-sm md:text-base font-light leading-relaxed max-w-xl mx-auto">
            {jp ? "抽出・焙煎・カッピングに使える無料ツール。ログイン不要。" : "Free tools for brewing, roasting and cupping. No sign-in required."}
          </p>
        </header>
        {membersEnabled&&<div className="mb-8 p-5 md:p-7 rounded-2xl bg-panel border border-accent/30 flex flex-col sm:flex-row gap-5 sm:items-center justify-between"><div><p className="text-accent text-xs tracking-widest mb-2">STORK COFFEE</p><h2 className="text-xl text-foreground">{jp?"自分だけのコーヒージャーナル":"Your personal coffee journal"}</h2><p className="text-muted text-sm mt-2">{jp?"ツールは無料・登録不要。会員なら記録を保存して見返せます。":"Tools remain free, no sign-in required. Members can save and revisit records."}</p></div><Link href="/members" className="shrink-0 bg-action text-on-action rounded-xl px-5 py-3 font-medium text-center text-sm">{jp?"マイページ / 無料会員":"My journal / Free account"}</Link></div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map(tool => {
            const Icon = tool.icon;
            return (
              <Link href={tool.href} key={tool.href} className="group flex flex-col rounded-3xl border border-border bg-panel p-7 md:p-9 min-h-[310px] hover:border-accent/50 hover:bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <div className="flex justify-between items-start mb-12">
                  <span className="w-14 h-14 rounded-2xl flex items-center justify-center bg-accent/10 text-accent"><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></span>
                  <span className="text-xs font-mono text-muted">{tool.number} / {String(tools.length).padStart(2, "0")}</span>
                </div>
                <p className="text-[10px] tracking-[0.18em] text-accent mb-3">{tool.subtitle}</p>
                <h2 className="text-2xl text-foreground mb-3 font-light">{tool.title}</h2>
                <p className="text-sm text-muted font-light leading-relaxed mb-7">{tool.description}</p>
                <span className="mt-auto flex items-center gap-2 text-sm text-accent group-hover:gap-3 transition-all">{jp ? "ツールを使う" : "Open tool"}<ArrowUpRight size={17} aria-hidden="true" /></span>
              </Link>
            );
          })}
        </div>
        <div className="mt-16"><GearEntry/><CoffeeGuideList /></div>
      </div>
    </main>
  );
}

