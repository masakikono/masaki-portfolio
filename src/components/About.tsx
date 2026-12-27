"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

import Activity from "./Activity";

const About = () => {
  const { t, lang } = useLanguage();
  
  return (
    <section id="about" className="py-24 px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-center gap-16">
      <motion.div 
        className="w-full md:w-[40%] flex justify-center md:sticky md:top-32"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative w-full max-w-[440px] aspect-[3/4] overflow-hidden rounded-2xl filter brightness-90 contrast-110 shadow-2xl">
          <Image 
            src="/images/blue-lagoon-sign.jpg" 
            alt="Masaki Kono at the Blue Lagoon, Iceland"
            fill
            className="object-contain object-center bg-[#0a1525]"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </motion.div>
      
      <motion.div 
        className="w-full max-w-full min-w-0 md:w-[60%] flex flex-col items-center md:items-start text-center md:text-left overflow-hidden"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="text-sm font-semibold mb-12 tracking-[0.4em] uppercase text-[#daa520]">{t.about.title}</h2>
        
        <div className="text-sm md:text-base font-light leading-[2.2] text-neutral-300 space-y-8 w-full">
          <p className="whitespace-pre-line">
            {t.about.content}
          </p>
        </div>
        
        <div className="mt-12 w-full text-left">
          <h3 className="text-sm font-semibold tracking-widest text-[#daa520] mb-6">{lang === "ja" ? "専門性・スキル" : "Expertise & skills"}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(lang === "ja" ? [
              ["焙煎・品質管理", "Diedrichでの本焙煎、IKAWA・ROESTでのサンプル焙煎、カッピングとプロファイル調整。Cropsterの使用経験あり。"],
              ["店舗・焙煎所の運営", "抽出指導、新人教育、生豆・焙煎豆の在庫管理、卸先・通販向けの出荷。"],
              ["法人営業・英語での商談", "顧客の選定、製品デモ、見積・請求、最低発注数量や納期、支払条件の交渉。"],
              ["開発・AI活用", "Next.jsとReactで抽出や焙煎のツールを開発。営業先の整理や英文提案の作成にもAIを活用。"]
            ] : [
              ["Roasting & quality control", "Production roasting on a Diedrich, sample roasting on IKAWA and ROEST machines, cupping and profile adjustments. Experience with Cropster."],
              ["Café & roastery operations", "Barista training, green and roasted coffee inventory, and fulfilment for wholesale and online orders."],
              ["B2B sales in English", "Prospecting, product demos, quotes and invoices, and negotiations on minimum orders, delivery and payment terms."],
              ["Software & AI", "I build brewing and roasting tools with Next.js and React, and use AI to organise prospect lists and draft proposals in English."]
            ]).map(([title, description]) => <div key={title} className="p-5 rounded-xl border border-white/10 bg-white/5"><h4 className="text-white font-medium mb-3">{title}</h4><p className="text-sm text-neutral-400 leading-relaxed">{description}</p></div>)}
          </div>
        </div>
        <Activity />
      </motion.div>
    </section>
  );
};

export default About;
