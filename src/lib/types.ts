export type SectorSlug = "restaurantes" | "servicios" | "tiendas";
export type CatalogItemType = "dish" | "service" | "product";
export type Sector = { slug: SectorSlug; name: string; description: string; icon: string };
export type City = { code: string; label: string; region: string };
export type Currency = { code: string; label: string; symbol: string };
export type Language = { code: string; label: string; country: string };
export type CatalogItem = {
  id: string;
  type: CatalogItemType;
  name: string;
  description?: string;
  price?: number;
  currency?: "XAF";
  prices?: { XAF: number; EUR: number; USD: number };
  duration?: number;
  image?: string;
  images?: string[];
  category?: string;
  active?: boolean;
  options?: { sizes?: string[]; colors?: string[] };
};
export type Business = {
  slug: string; name: string; sector: SectorSlug; category: string;
  description: string; cover: string; city: string; address: string;
  coords: { lat: number; lng: number }; phone: string; whatsapp: string;
  rating?: number; isOpen: boolean; isVerified?: boolean; isFeatured?: boolean;
  catalog: CatalogItem[];
};
export type LocalizedString = string | { es: string; en: string; fr: string };
