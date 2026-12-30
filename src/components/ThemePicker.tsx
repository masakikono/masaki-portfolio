"use client";

import { useSyncExternalStore } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { applyTheme, normalizeTheme, THEME_KEY, type Theme } from "@/lib/theme.mjs";

const EVENT = "mk-theme-change";
function subscribe(change: () => void) {
  const storageChanged = (event: StorageEvent) => {
    if (event.key !== THEME_KEY && event.key !== null) return;
    applyTheme(document.documentElement, event.newValue);
    change();
  };
  window.addEventListener("storage", storageChanged);
  window.addEventListener(EVENT, change);
  return () => {
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener(EVENT, change);
  };
}
function currentTheme() {
  return normalizeTheme(document.documentElement.getAttribute("data-theme"));
}
function serverTheme(): Theme { return "system"; }

export default function ThemePicker() {
  const { lang } = useLanguage();
  const theme = useSyncExternalStore(subscribe, currentTheme, serverTheme);
  const ja = lang === "ja";
  const setTheme = (value: string) => {
    const next = applyTheme(document.documentElement, value);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* Still applies for this page. */ }
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <select
      aria-label={ja ? "表示テーマ" : "Color theme"}
      value={theme}
      onChange={event => setTheme(event.target.value)}
      className="min-h-10 max-w-[92px] rounded-md border border-control bg-panel px-1.5 text-xs font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <option value="system">{ja ? "自動" : "Auto"}</option>
      <option value="light">{ja ? "ライト" : "Light"}</option>
      <option value="dark">{ja ? "ダーク" : "Dark"}</option>
    </select>
  );
}
