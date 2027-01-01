// src/context/data-context.tsx
"use client";

import { createContext, useContext, useMemo, ReactNode } from "react";
import { useApp } from "@/context/app-context";
import { BUSINESSES as RAW_BUSINESSES, SECTORS as RAW_SECTORS } from "@/data/db";
import {
  resolveBusiness,
  resolveSector,
  resolveCategory,
  resolveCurrency,
  resolveLanguage,
} from "@/lib/localize";
import { useClientDatabase } from "@/services/client-repository";
import type { Business, Sector } from "@/lib/types";

interface DataContextType {
  businesses: Business[];
  sectors: Sector[];
  getBusiness: (slug: string) => Business | undefined;
  resolveCategory: (c: string) => string;
  resolveCurrency: (c: string) => string;
  resolveLanguage: (c: string) => string;
  lang: string;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const { lang } = useApp();
  const database = useClientDatabase();

  const businesses = useMemo(
    () => (database?.clients.map(c => c.business) ?? RAW_BUSINESSES).map((b) => resolveBusiness(b, lang)),
    [lang, database]
  );

  const sectors = useMemo(
    () => RAW_SECTORS.map((s) => resolveSector(s, lang)), // ← MAYÚSCULAS
    [lang]
  );

  const value: DataContextType = {
    businesses,
    sectors,
    getBusiness: (slug: string) => businesses.find((b) => b.slug === slug),
    resolveCategory: (c: string) => resolveCategory(c, lang),
    resolveCurrency: (c: string) => resolveCurrency(c, lang),
    resolveLanguage: (c: string) => resolveLanguage(c, lang),
    lang,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData debe usarse dentro de DataProvider");
  return ctx;
}