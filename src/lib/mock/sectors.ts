// src/lib/mock/sectors.ts
import type { Sector } from "@/lib/types";

export const SECTORS: Sector[] = [
  {
    slug: "restaurantes",
    name: "Restaurantes",
    description: "Comida, cafés y bebidas",
    icon: "UtensilsCrossed",
  },
  {
    slug: "servicios",
    name: "Servicios",
    description: "Profesionales y establecimientos",
    icon: "Scissors",
  },
  {
    slug: "tiendas",
    name: "Tiendas",
    description: "Comercio y productos",
    icon: "ShoppingBag",
  },
];