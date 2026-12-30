"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { motion, useScroll, useTransform } from "framer-motion";

const GalleryItem = ({ img, index, onOpen }: { img: { src: string; alt: string; position: string; height: string }, index: number, onOpen: () => void }) => {
  const { scrollYProgress } = useScroll();
  const [isMobile, setIsMobile] = React.useState(true);
  
  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Disable vertical parallax on mobile to prevent images from overlapping
  const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : (index % 2 === 0 ? -40 : 40)]);

  return (
    <motion.button type="button" aria-label={img.alt} onClick={onOpen}
      style={{ y }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className={`relative overflow-hidden bg-panel rounded-[2.5rem] cursor-pointer group shadow-2xl mb-12 w-full break-inside-avoid inline-block ${img.height} border border-border`}
    >
      <Image
        src={img.src}
        alt={img.alt || "Portfolio moment"}
        fill
        className={`object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 group-hover:scale-105 ${img.position}`}
        loading="lazy"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute top-10 right-10 w-1.5 h-1.5 rounded-full bg-foreground/10 group-hover:bg-accent transition-colors duration-500" />
    </motion.button>
  );
};

const Gallery = () => {
  const { lang } = useLanguage();
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = React.useState<{src: string; alt: string} | null>(null);
  const images = [
    { id: 1, src: "/images/laughing-outdoors.jpg", alt: "Masaki Kono laughing outdoors", height: "h-[600px]", position: "object-[center_15%]" },
    { id: 2, src: "/images/kaf-coffee.jpg", alt: "Specialty coffee moment at a café", height: "h-[400px]", position: "object-center" },
    { id: 3, src: "/images/laughing-laptop.jpg", alt: "Masaki Kono working on a laptop", height: "h-[650px]", position: "object-[center_10%]" },
    { id: 4, src: "/images/blue-lagoon-sign.jpg", alt: "Masaki Kono at the Blue Lagoon sign, Iceland", height: "h-[350px]", position: "object-center" },
    { id: 5, src: "/images/Iceland.jpg", alt: "Dramatic Icelandic landscape", height: "h-[500px]", position: "object-center" },
    { id: 6, src: "/images/blue-lagoon-drink.jpg", alt: "Enjoying a drink at the Blue Lagoon, Iceland", height: "h-[450px]", position: "object-center" },
  ];

  return (
    <section id="portfolio" className="pt-12 pb-32 px-6 max-w-7xl mx-auto overflow-visible relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-32"
      >
        <span className="text-[10px] font-bold tracking-[0.8em] uppercase text-accent mb-6 block">Life & Travel</span>
        <h1 className="text-4xl md:text-6xl font-light text-foreground tracking-tight uppercase">
          Gallery
        </h1>
      </motion.div>
      
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">
        {images.map((img, index) => (
          <GalleryItem key={img.id} img={img} index={index} onOpen={() => { setSelected(img); dialog.current?.showModal(); }} />
        ))}
      </div>

      <dialog ref={dialog} onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className="fixed inset-0 m-auto w-[95vw] max-w-5xl bg-page text-foreground rounded-xl p-4 backdrop:bg-black/85">
        <button type="button" onClick={() => dialog.current?.close()} className="block ml-auto mb-2 p-2 text-foreground">{lang === "ja" ? "閉じる ×" : "Close ×"}</button>
        {selected && <div className="relative h-[72vh] w-full"><Image src={selected.src} alt={selected.alt} fill sizes="95vw" className="object-contain" /></div>}
      </dialog>
    </section>
  );
};

export default Gallery;

