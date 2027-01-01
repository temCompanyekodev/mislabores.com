import type { Business, CatalogItem, Sector } from "@/lib/types";
import { T_BUSINESSES, T_ITEMS, T_SECTORS, T_CATEGORIES, T_CURRENCIES, T_LANGUAGES, type LocStr } from "@/data/translations";

const pick = (v: LocStr | undefined, lang: string, fallback: string): string => {
  if (!v) return fallback;
  return (v as any)[lang] ?? v.es ?? fallback;
};

export const resolveBusiness = (raw: Business, lang: string): Business => {
  const tr = T_BUSINESSES[raw.slug] ?? {};
  return {
    ...raw,
    name: pick(tr.name, lang, raw.name),
    description: pick(tr.description, lang, raw.description),
    category: pick(T_CATEGORIES[raw.category], lang, raw.category),
    catalog: raw.catalog.map(item => resolveItem(item, lang)),
  };
};

export const resolveItem = (item: CatalogItem, lang: string): CatalogItem => {
  const tr = T_ITEMS[item.id] ?? {};
  return {
    ...item,
    name: pick(tr.name, lang, item.name),
    description: item.description ? pick(tr.description, lang, item.description) : undefined,
  };
};

export const resolveSector = (raw: Sector, lang: string): Sector => {
  const tr = T_SECTORS[raw.slug] ?? {};
  return {
    ...raw,
    name: pick(tr.name, lang, raw.name),
    description: pick(tr.description, lang, raw.description),
  };
};

export const resolveCategory = (c: string, lang: string) => pick(T_CATEGORIES[c], lang, c);
export const resolveCurrency = (c: string, lang: string) => pick(T_CURRENCIES[c], lang, c);
export const resolveLanguage = (c: string, lang: string) => pick(T_LANGUAGES[c], lang, c);