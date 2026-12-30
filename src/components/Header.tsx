"use client";

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { UserRound } from 'lucide-react';
import { getSession, membersEnabled, MEMBER_SESSION_EVENT } from '@/lib/member/client';
import { showServices } from "@/lib/services";
import Link from 'next/link';
import { useLanguage } from "@/context/LanguageContext";

const Header = () => {
  const { lang, setLang, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const pathname = usePathname();

  // This only controls a navigation link. The server independently authorizes every record request.
  useEffect(() => {
    if (!membersEnabled) return;
    let disposed = false;
    let version = 0;
    const refresh = () => {
      const current = ++version;
      void getSession().then(session => {
        if (!disposed && current === version) setSignedIn(session.signedIn === true);
      }).catch(() => {
        if (!disposed && current === version) setSignedIn(false);
      });
    };
    const onSessionChange = () => {
      setSignedIn(false);
      refresh();
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) refresh();
    };
    refresh();
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener(MEMBER_SESSION_EVENT, onSessionChange);
    return () => {
      disposed = true;
      window.removeEventListener('focus', refresh);
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener(MEMBER_SESSION_EVENT, onSessionChange);
    };
  }, [pathname]);

  const memberLabel = lang === 'ja' ? 'マイページ' : 'My page';

  const navItems = [
    { label: t.nav.about, href: "/" },
    { label: t.nav.journey, href: "/journey" },
    { label: t.nav.tools, href: "/coffee-tools" },
    { label: t.nav.portfolio, href: "/portfolio" },
    ...(showServices ? [{ label: t.nav.products, href: "/products" }] : []),
    { label: t.nav.insights as string, href: "/insights" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300 print:hidden">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className={`flex items-center z-50 relative ${membersEnabled ? "space-x-3 xl:space-x-6" : "space-x-6"}`}>
          <Link href="/" className="text-lg tracking-[0.3em] font-bold uppercase text-foreground">
            MK
          </Link>
          
          <div className={`hidden ${membersEnabled ? "xl:flex" : "sm:flex"} items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm cursor-pointer hover:bg-white/10 transition-colors`}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] tracking-widest uppercase font-medium text-emerald-400/90">
              Available
            </span>
          </div>
        </div>
        
        {/* Desktop Nav */}
        <nav className={`hidden ${membersEnabled ? "lg:flex gap-4 xl:gap-8" : "md:flex space-x-8"} items-center text-sm font-medium tracking-wide`}>
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-muted hover:text-foreground transition-colors duration-300">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 z-50 relative">
          {signedIn && membersEnabled && (
            <Link href="/members" prefetch={false}
              aria-current={pathname === '/members' ? 'page' : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#daa520]/60 px-3 text-xs font-semibold text-[#daa520] hover:bg-[#daa520]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#daa520]">
              <UserRound size={16} aria-hidden="true" />
              <span>{memberLabel}</span>
            </Link>
          )}
          <div className={`hidden ${membersEnabled ? "lg:flex" : "md:flex"} items-center space-x-2 text-xs font-semibold`}>
          <button 
            onClick={() => setLang("ja")}
            className={`transition-colors ${lang === "ja" ? "text-foreground" : "text-muted hover:text-foreground"}`}
          >
            JP
          </button>
          <span className="text-muted">/</span>
          <button 
            onClick={() => setLang("en")}
            className={`transition-colors ${lang === "en" ? "text-foreground" : "text-muted hover:text-foreground"}`}
          >
            EN
          </button>
          </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`${membersEnabled ? "lg:hidden" : "md:hidden"} text-foreground p-2 relative`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={lang === "ja" ? "メニュー" : "Toggle menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {isMobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-background z-40 h-screen w-full">
          <div className="flex flex-col h-full px-12 pt-32 pb-16">
            <nav className="flex flex-col items-start space-y-8 text-xl sm:text-2xl tracking-widest uppercase">
              {navItems.map((item, idx) => (
                <Link 
                  key={item.label} 
                  href={item.href} 
                  className="text-foreground hover:text-[#daa520] transition-colors flex items-center gap-4 group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  
                  {item.label}
                </Link>
              ))}
            </nav>
            
            <div className="mt-auto pt-12 border-t border-border flex items-center space-x-6 text-sm font-semibold">
              <button 
                onClick={() => { setLang("ja"); setIsMobileMenuOpen(false); }}
                className={`transition-colors py-2 ${lang === "ja" ? "text-[#daa520] border-b border-[#daa520]" : "text-muted hover:text-foreground"}`}
              >
                JAPANESE
              </button>
              <button 
                onClick={() => { setLang("en"); setIsMobileMenuOpen(false); }}
                className={`transition-colors py-2 ${lang === "en" ? "text-[#daa520] border-b border-[#daa520]" : "text-muted hover:text-foreground"}`}
              >
                ENGLISH
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
