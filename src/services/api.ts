// src/services/api.ts
import { BUSINESSES, TESTIMONIALS } from "@/data/db";
import { Business } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getFeaturedBusinesses(cityCode?: string): Promise<Business[]> {
  await delay(300);
  let results = BUSINESSES.filter(b => b.isFeatured);
  if (cityCode) {
    // Buscamos el nombre real de la ciudad en base al código (malabo -> Malabo)
    const cityName = cityCode.charAt(0).toUpperCase() + cityCode.slice(1);
    results = results.filter(b => b.city.toLowerCase() === cityName.toLowerCase());
  }
  return results;
}

export async function getTrendingBusinesses(cityCode?: string): Promise<Business[]> {
  await delay(300);
  let results = BUSINESSES.filter(b => !b.isFeatured); // Simulamos que estos son tendencia
  if (cityCode) {
    const cityName = cityCode.charAt(0).toUpperCase() + cityCode.slice(1);
    results = results.filter(b => b.city.toLowerCase() === cityName.toLowerCase());
  }
  return results;
}