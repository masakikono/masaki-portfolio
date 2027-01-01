"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Calendar, Mail } from "lucide-react";
import { emailHref } from "@/lib/inquiry";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: string;
    description: string;
    schedule?: string;
    scopeTitle?: string;
    scope?: string[];
    scopeNote?: string;
    image: string;
    checkoutUrl: string;
    buttonText: string;
    disabled?: boolean;
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const {lang} = useLanguage();
  const ja = lang === "ja";
  const isEmail = product.checkoutUrl === emailHref;
  const ActionIcon = isEmail ? Mail : Calendar;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col bg-panel/40 border border-border rounded-3xl overflow-hidden backdrop-blur-xl hover:border-accent/30 transition-all duration-500"
    >
      {/* Product Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image 
          src={product.image} 
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-page via-transparent to-transparent opacity-60" />
        
        {/* Price Tag */}
        {product.price && (
          <div className="absolute top-6 right-6 bg-page/80 backdrop-blur-md px-4 py-2 rounded-full border border-border">
            <span className="text-foreground tracking-widest">{product.price}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-1">
        <h2 className="text-2xl text-foreground mb-3 group-hover:text-accent transition-colors">
          {product.name}
        </h2>
        <p className="text-sm font-light text-muted mb-8 leading-relaxed flex-1">
          {product.description}
        </p>

        {product.scope && (
          <div className="mb-6 border-t border-border pt-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">{product.scopeTitle}</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted">
              {product.scope.map(item => <li key={item}>{item}</li>)}
            </ul>
            {product.scopeNote && <p className="mt-4 text-xs leading-relaxed text-muted">{product.scopeNote}</p>}
          </div>
        )}

        {product.schedule && (
          <p className="mb-5 text-sm text-muted">{product.schedule}</p>
        )}

        {product.id === "cafe-web-design" && (
          <div className="mb-5 space-y-4">
            <Link href="/products/cafe-demo" className="flex items-center justify-center min-h-11 rounded-xl border border-accent text-accent text-sm font-medium hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-accent">
              {ja ? "制作サンプルを見る（架空店舗）" : "View a fictional café website example"}
            </Link>
            <p className="text-xs text-muted leading-relaxed">
              {ja ? "ご相談時には、店舗名・作りたいページ・希望時期を分かる範囲でお知らせください。初回は相談のみで、申込や決済は発生しません。" : "For an enquiry, share your shop name, website needs and preferred timing if known. An initial enquiry does not commit you to a purchase."}
            </p>
          </div>
        )}

        {product.disabled ? (
          <button disabled className="w-full py-4 rounded-xl bg-foreground/20 text-foreground opacity-50">{product.buttonText}</button>
        ) : (
          <a
            href={product.checkoutUrl}
            target={isEmail ? undefined : "_blank"}
            rel={isEmail ? undefined : "noopener noreferrer"}
            className="w-full flex items-center justify-center gap-2 text-center px-3 py-4 bg-inverse text-on-inverse rounded-xl font-semibold tracking-widest uppercase text-xs hover:bg-action hover:text-on-action focus-visible:outline-2 focus-visible:outline-accent">
            <ActionIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            {product.buttonText}
          </a>
        )}
      </div>

      {/* Decorative Brand Accent */}
      <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-accent transition-all duration-700" />
    </motion.div>
  );
};

export default ProductCard;

