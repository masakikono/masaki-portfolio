import Link from "next/link";
import type { Metadata } from "next";
export const metadata:Metadata={title:"STORK COFFEE LAB",alternates:{canonical:"/lab"}};
export default function LabPage(){return <section className="py-16 space-y-8"><p className="text-[#daa520] tracking-widest text-sm">STORK COFFEE LAB</p><h1 className="text-4xl md:text-6xl font-semibold">Brew with curiosity.<br/>Roast with purpose.</h1><p className="text-slate-300">抽出・焙煎・器具を深く理解するためのコーヒー専門メディア。</p><p className="text-slate-300">Coffee science, equipment and experience.</p><div className="flex flex-wrap gap-4"><Link className="border border-[#daa520] px-5 py-3 rounded" href="/lab/ja" lang="ja">日本語</Link><Link className="border border-[#daa520] px-5 py-3 rounded" href="/lab/en" lang="en">English</Link></div></section>}
