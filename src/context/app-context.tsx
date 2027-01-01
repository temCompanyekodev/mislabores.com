// src/context/app-context.tsx
"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLocale } from "next-intl";
import { localeOf } from "@/lib/seo";
import { useRouter } from "next/navigation";

type LangCode = string;

interface AppContextType {
  city: string;
  setCity: (city: string) => void;
  currency: string;
  setCurrency: (currency: string) => void;
  lang: LangCode;
  setLang: (lang: LangCode) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const initialLocale = useLocale();

  const [city, setCity] = useState("malabo");
  const [currency, setCurrency] = useState("XAF");
  const [lang, setLangState] = useState<LangCode>(initialLocale);

  // Al montar: cookie > localStorage > default
  useEffect(() => {
    const cookieLang = getCookie("NEXT_LOCALE");
    const savedCity = localStorage.getItem("app_city");
    const savedCurrency = localStorage.getItem("app_currency");
    const savedLang = localStorage.getItem("app_lang");

    if (savedCity) setCity(savedCity);
    if (savedCurrency) setCurrency(savedCurrency);
    
    // Prioridad: cookie > localStorage
    const finalLang = localeOf(new URLSearchParams(window.location.search).get("lang") || cookieLang || savedLang || initialLocale);
    setLangState(finalLang);
    
    // Si hay discrepancia, la cookie gana
    if (cookieLang && cookieLang !== savedLang) {
      localStorage.setItem("app_lang", cookieLang);
    }
  }, []);

  useEffect(() => { document.documentElement.lang = localeOf(lang); }, [lang]);
  useEffect(() => { localStorage.setItem("app_city", city); }, [city]);
  useEffect(() => { localStorage.setItem("app_currency", currency); }, [currency]);

  // Función setLang con efecto completo
  const setLang = (newLang: LangCode) => {
    setLangState(newLang);
    localStorage.setItem("app_lang", newLang);
    // Cookie = fuente de verdad para next-intl
    document.cookie = `NEXT_LOCALE=${newLang};path=/;max-age=31536000;SameSite=Lax`;
    // Fuerza a re-renderizar los Server Components con el nuevo idioma
    const url = new URL(window.location.href);
    url.searchParams.set("lang", localeOf(newLang));
    router.replace(url.pathname + url.search + url.hash, { scroll: false });
  };

  return (
    <AppContext.Provider value={{ city, setCity, currency, setCurrency, lang, setLang }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp debe usarse dentro de un AppProvider");
  return context;
}