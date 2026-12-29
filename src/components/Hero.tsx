"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const Hero = () => {
  const { t, lang } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="relative w-full min-h-[76svh] flex flex-col items-center justify-center text-center overflow-hidden pt-28 pb-20 px-5 md:pt-32 md:pb-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/Iceland.jpg"
            alt="Icelandic landscape — the journey of Masaki Kono"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050a15] via-[#050a15]/80 to-[#050a15]/60" />
        </div>

        <motion.div
          className="relative z-10 w-full max-w-5xl flex flex-col items-center"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-light tracking-[0.14em] text-white mb-5 uppercase">
            {t.hero.title}
          </h1>
          <p className="max-w-3xl text-xl sm:text-2xl md:text-3xl font-light tracking-wide leading-relaxed text-[#f3f1eb] text-balance">
            {t.hero.subtitle.split(lang === "ja" ? /(?<=、)/ : /(?<=\.)\s+/).map((phrase, i) => (
              <span key={phrase} className="inline-block">{i > 0 && lang === "en" ? "\u00a0" : ""}{phrase}</span>
            ))}
          </p>
          <p className="mt-5 max-w-2xl text-base text-neutral-200 leading-relaxed text-pretty">
            {t.hero.valueProp}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/journey" className="bg-[#daa520] text-[#050a15] px-6 py-3 rounded-sm font-semibold text-sm hover:bg-[#e5b844] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{t.hero.careerCta}</a>
            <a href="/coffee-tools" className="border border-white/40 text-white px-6 py-3 rounded-sm text-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{t.hero.toolsCta}</a>
          </div>
          <a href="/contact" className="mt-5 text-sm text-neutral-200 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{t.hero.contactCta}</a>
        </motion.div>

        <a href="#career-highlights" className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 group text-white/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <span className="text-xs tracking-widest font-medium uppercase mb-1">{t.hero.scroll}</span>
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </a>
      </section>

      <section id="career-highlights" aria-labelledby="career-highlights-title" className="scroll-mt-16 border-y border-white/10 bg-[#0a1525] px-5 py-10 md:py-12">
        <div className="max-w-6xl mx-auto">
          <h2 id="career-highlights-title" className="mb-7 text-center text-sm font-semibold tracking-[0.2em] uppercase text-[#daa520]">{t.hero.highlightsTitle}</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-7" role="list">
            {t.hero.highlights.map(({ value, unit, label, detail }, index) => (
              <li key={label} className={`min-w-0 px-3 sm:px-6 text-center ${index % 2 === 1 ? "border-l border-white/10" : ""} ${index === 2 ? "lg:border-l lg:border-white/10" : ""}`}>
                <div className="flex flex-wrap items-baseline justify-center gap-x-1.5 text-white">
                  <span className="text-4xl sm:text-5xl font-light tracking-tight tabular-nums">{value}</span>
                  {unit && <span className="text-sm text-neutral-300">{unit}</span>}
                </div>
                <p className="mt-3 text-sm sm:text-base font-medium leading-snug text-white">{label}</p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-400">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Hero;
