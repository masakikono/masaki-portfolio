"use client";

import React, { createContext, useContext, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { guideLocation, guidePath } from "@/lib/seo.mjs";
import { translations } from "@/i18n/translations";

type Language = "ja" | "en";
type Translations = typeof translations.ja;

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const location = guideLocation(usePathname());
  const articleLang = location?.lang;
  const router = useRouter();
  const [preferredLang, setLangState] = useState<Language>("en");
  const lang = location?.lang ?? preferredLang;

  React.useEffect(() => {
    // Browser preference is external to the server render. Apply after hydration.
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      let stored: string | null = null;
      try { stored = localStorage.getItem("mk_portfolio_lang"); } catch { /* Optional storage. */ }
      const next = articleLang ?? (stored === "ja" || stored === "en" ? stored : navigator.language.startsWith("ja") ? "ja" : "en");
      setLangState(next);
      try { localStorage.setItem("mk_portfolio_lang", next); } catch { /* Optional storage. */ }
    });
    return () => { cancelled = true; };
  }, [articleLang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    if (typeof window !== "undefined") {
      try { localStorage.setItem("mk_portfolio_lang", newLang); } catch { /* Language switching still works in memory. */ }
    }
    if (location && location.lang !== newLang) router.push(guidePath(location.slug, newLang));
  };

  React.useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
