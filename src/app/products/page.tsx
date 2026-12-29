"use client";

import React from "react";
import ProductCard from "@/components/ProductCard";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function ProductsPage() {
  const { t } = useLanguage();
  const productsData = t.products;

  if (!productsData || !productsData.items) return null;

  return (
    <main className="flex-1 w-full bg-[#050a15] pt-32 pb-48 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <section className="relative mb-32 flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="w-24 h-24 mb-10 rounded-full bg-[#daa520]/10 flex items-center justify-center text-[#daa520] border border-[#daa520]/20"
            >
                <Globe className="w-10 h-10" />
            </motion.div>
            
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl text-white text-center mb-8 tracking-tight"
            >
                {productsData.title}
            </motion.h1>
            
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl font-light text-neutral-400 max-w-2xl text-center leading-relaxed"
            >
                {productsData.content}
            </motion.p>

            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#daa520]/5 rounded-full blur-[120px] -z-10" />
        </section>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {productsData.items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
