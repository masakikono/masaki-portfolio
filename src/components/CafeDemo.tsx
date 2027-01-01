"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function CafeDemo(){
 const {lang}=useLanguage(),ja=lang==="ja";
 const menu = [
   {ja:"ハンドドリップ",en:"Filter coffee",price:"¥600",noteJa:"季節のシングルオリジン",noteEn:"Seasonal single origin"},
   {ja:"フラットホワイト",en:"Flat white",price:"¥650",noteJa:"エスプレッソとミルク",noteEn:"Espresso and milk"},
   {ja:"エスプレッソ",en:"Espresso",price:"¥450",noteJa:"その日のハウスブレンド",noteEn:"House blend of the day"},
 ];
 return <main className="pt-24 pb-16 px-4 sm:px-6 bg-page text-foreground">
   <div className="max-w-5xl mx-auto">
    <Link href="/products" className="text-sm text-accent underline underline-offset-4 inline-flex items-center min-h-11">{ja?"サービスに戻る":"Back to services"}</Link>
    <div className="rounded-2xl border border-border bg-panel p-4 mb-6 text-sm leading-relaxed text-muted">
      {ja?"架空のカフェを想定した制作サンプルです。実在の店舗・受注実績・営業案内ではありません。":"A fictional café website example. It is not a real shop, client project or business listing."}
    </div>
    <div className="rounded-3xl overflow-hidden border border-border bg-[#f5f1e7] text-[#263e35]">
      <header className="flex items-center justify-between gap-3 py-5 px-5 sm:px-10 border-b border-[#b3bbaa]">
       <span className="text-lg font-semibold tracking-[.12em]">MORNING / FIELD</span>
       <nav aria-label={ja?"サンプル店舗内の案内":"Demo café navigation"} className="flex gap-4 text-sm"><a href="#sample-menu" className="underline underline-offset-4">{ja?"メニュー":"Menu"}</a><a href="#sample-visit" className="underline underline-offset-4">{ja?"営業案内":"Visit"}</a></nav>
      </header>
      <section className="bg-[#263e35] text-[#f5f1e7] px-6 sm:px-12 py-16 sm:py-24">
        <h1 className="font-serif text-5xl sm:text-7xl leading-none tracking-tight">{ja?"日々に、":"A quiet"}<br/>{ja?"一杯の余白を。":"moment."}</h1>
        <p className="max-w-xl mt-8 text-lg leading-relaxed text-[#e6e8db]">{ja?"季節の豆と丁寧な抽出。いつもの朝に、少しだけ特別なコーヒーを。":"Seasonal coffee, thoughtfully brewed. A little something for your everyday morning."}</p>
        <a href="#sample-menu" className="mt-8 inline-flex bg-[#f5f1e7] text-[#263e35] rounded-full px-6 min-h-12 items-center font-medium">{ja?"メニューを見る":"Explore the menu"}</a>
      </section>
      <section id="sample-menu" className="scroll-mt-24 px-6 sm:px-12 py-14">
        <h2 className="font-serif text-3xl sm:text-4xl mb-8">{ja?"コーヒーメニュー":"Coffee menu"}</h2>
        <ul className="divide-y divide-[#b3bbaa]">{menu.map(item=><li key={item.en} className="flex items-start gap-4 py-5 justify-between"><div><h3 className="text-xl font-medium">{item[lang]}</h3><p className="text-sm mt-1 text-[#485e51]">{ja?item.noteJa:item.noteEn}</p></div><span className="text-lg tabular-nums shrink-0">{item.price}</span></li>)}</ul>
        <p className="text-xs text-[#485e51] mt-4">{ja?"表示価格はサンプルです。":"Illustrative prices only."}</p>
      </section>
      <section id="sample-visit" className="scroll-mt-24 px-6 sm:px-12 py-14 border-t border-[#b3bbaa]">
        <h2 className="font-serif text-3xl sm:text-4xl mb-6">{ja?"営業案内":"Plan your visit"}</h2>
        <dl className="grid gap-4 sm:grid-cols-2"><div><dt className="text-sm text-[#485e51]">{ja?"営業時間（例）":"Example hours"}</dt><dd className="text-xl mt-2">08:00–17:00</dd></div><div><dt className="text-sm text-[#485e51]">{ja?"アクセス":"Location"}</dt><dd className="text-xl mt-2">{ja?"店舗情報を掲載":"Your shop details"}</dd></div></dl>
        <p className="text-sm mt-5 text-[#485e51]">{ja?"実店舗情報・地図・SNSはご依頼者様の情報で制作します。":"Real opening hours, map links and social profiles are supplied by the client."}</p>
      </section>
    </div>
    <div className="mt-8 border border-border bg-panel rounded-2xl p-6 sm:p-8">
      <h2 className="text-xl mb-2">{ja?"あなたの店舗に合わせて制作します":"Tailored to your café"}</h2>
      <p className="text-muted text-sm leading-relaxed mb-5">{ja?"写真やブランドカラー、メニュー、営業時間などを差し替え、スマートフォンで見やすいサイトに仕上げます。":"Adapt the branding, images, menu and hours to a mobile-friendly site for your own business."}</p>
      <Link href="/products" className="inline-flex min-h-11 bg-action text-on-action px-5 items-center rounded-xl">{ja?"制作プラン・相談方法を見る":"See the website package and contact options"}</Link>
    </div>
   </div>
 </main>;
}
