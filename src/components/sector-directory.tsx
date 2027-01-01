// src/components/sector-directory.tsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Search, MapPin, Star, BadgeCheck, LayoutGrid, Map as MapIcon, 
  CheckCircle2, XCircle, Store, Flame, UtensilsCrossed 
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CITIES } from "@/data/db";
import { useData } from "@/context/data-context";
import MapViewWrapper from "@/components/map-view-wrapper";

export function SectorDirectory({ sectorSlug }: { sectorSlug: string }) {
  const { businesses: BUSINESSES } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("todas");
  const [selectedCategory, setSelectedCategory] = useState<string>("todas");
  const [viewMode, setViewMode] = useState<"split" | "grid">(sectorSlug === "restaurantes" ? "grid" : "split");

  // Extraer las categorías únicas de este sector (ej. Cafetería, Comida local, Pizzería)
  const categories = useMemo(() => {
    const cats = BUSINESSES.filter(b => b.sector === sectorSlug).map(b => b.category);
    return ["todas", ...Array.from(new Set(cats))];
  }, [sectorSlug, BUSINESSES]);

  // Lógica de filtrado
  const filteredBusinesses = useMemo(() => {
    return BUSINESSES.filter((biz) => {
      if (biz.sector !== sectorSlug) return false;

      const matchesSearch = 
        biz.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        biz.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCity = selectedCity === "todas" || biz.city.toLowerCase() === selectedCity.toLowerCase();
      const matchesCategory = selectedCategory === "todas" || biz.category === selectedCategory;

      return matchesSearch && matchesCity && matchesCategory;
    });
  }, [sectorSlug, searchTerm, selectedCity, selectedCategory, BUSINESSES]);

  const isRestaurant = sectorSlug === "restaurantes";

  return (
    <Container className="py-8">
      
      {/* BARRA DE BÚSQUEDA Y FILTROS */}
      <div className="mb-6 flex flex-col gap-4">
        
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative flex-1 w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input 
              placeholder={`Buscar ${isRestaurant ? 'restaurantes, platos...' : 'negocios, servicios...'}`}
              className="pl-12 h-12 rounded-full bg-muted/50 border-transparent focus-visible:ring-2 focus-visible:ring-primary shadow-inner text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            <div className="relative shrink-0">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <select 
                className="h-11 rounded-full border border-input bg-background pl-9 pr-4 py-2 text-sm font-medium focus:ring-2 focus:ring-primary outline-none cursor-pointer appearance-none"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="todas">Todas las ciudades</option>
                {CITIES.map(c => <option key={c.code} value={c.label}>{c.label}</option>)}
              </select>
            </div>

            {!isRestaurant && <div className="hidden lg:flex bg-muted p-1 rounded-full border ml-2 shrink-0">
              <button 
                onClick={() => setViewMode("split")}
                className={`p-2 rounded-full transition-all ${viewMode === "split" ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                <MapIcon className="size-5" />
              </button>
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-full transition-all ${viewMode === "grid" ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                <LayoutGrid className="size-5" />
              </button>
            </div>}
          </div>
        </div>

        {/* Píldoras de Categoría (Ideal para Restaurantes) */}
        {isRestaurant && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  selectedCategory === cat 
                    ? "border-primary bg-primary text-primary-foreground shadow-sm" 
                    : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary"
                }`}
              >
                {cat === "todas" ? "Todo el menú" : cat}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* CONTENIDO PRINCIPAL (MAPA + GRID) */}
      <div className="mb-4 text-sm font-semibold text-muted-foreground">
        Mostrando <span className="text-foreground">{filteredBusinesses.length}</span> resultados
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* GRID DE NEGOCIOS */}
        <div className={`flex-1 w-full grid gap-5 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"}`}>
          {filteredBusinesses.length === 0 ? (
            <div className="col-span-full py-24 flex flex-col items-center justify-center text-center bg-muted/20 rounded-3xl border border-dashed">
              {isRestaurant ? <UtensilsCrossed className="size-12 text-muted-foreground/40 mb-4" /> : <Store className="size-12 text-muted-foreground/40 mb-4" />}
              <p className="text-lg font-bold text-foreground">No se encontraron resultados</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                Prueba cambiando los filtros o el término de búsqueda.
              </p>
            </div>
          ) : (
            filteredBusinesses.map((biz) => (
              <Link key={biz.slug} href={`/negocios/${biz.slug}`} className="group block h-full">
                <Card className="overflow-hidden border border-border/50 bg-card p-0 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 h-full rounded-2xl flex flex-col">
                  
                  {/* Imagen y Badges */}
                  <div className="relative aspect-[4/3] overflow-hidden shrink-0">
                    <Image
                      src={biz.cover}
                      alt={biz.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 flex flex-col gap-2 items-start">
                      <Badge variant="secondary" className="bg-background/90 backdrop-blur-md rounded-lg shadow-sm font-semibold">
                        {biz.category}
                      </Badge>
                      {/* Etiqueta de "Popular" para restaurantes con nota alta */}
                      {isRestaurant && biz.rating && biz.rating >= 4.7 && (
                        <Badge className="bg-orange-500 hover:bg-orange-600 text-white border-0 shadow-sm">
                          <Flame className="size-3 mr-1" /> Popular
                        </Badge>
                      )}
                    </div>
                    <div className="absolute right-3 top-3">
                      {biz.isOpen ? (
                        <Badge className="bg-green-500 hover:bg-green-600 text-white border-0 shadow-sm"><CheckCircle2 className="size-3 mr-1" /> Abierto</Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-background/90 text-muted-foreground shadow-sm"><XCircle className="size-3 mr-1" /> Cerrado</Badge>
                      )}
                    </div>
                  </div>
                  
                  {/* Info del Negocio */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold line-clamp-1 flex items-center gap-1.5 group-hover:text-primary transition-colors">
                          {biz.name}
                          {biz.isVerified && <BadgeCheck className="size-4 text-primary shrink-0" />}
                        </h3>
                        {biz.rating && (
                          <div className="flex items-center gap-1 text-sm font-bold bg-muted px-2 py-0.5 rounded-md shrink-0">
                            <Star className="size-3.5 fill-amber-400 text-amber-400" /> {biz.rating}
                          </div>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="size-3.5 shrink-0" /> {biz.city}
                      </p>
                    </div>
                    
                    <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                        {biz.catalog.length} ítems en {isRestaurant ? "la carta" : "catálogo"}
                      </span>
                      <span className="text-xs font-bold text-primary group-hover:underline">
                        Ver ficha &rarr;
                      </span>
                    </div>
                  </div>

                </Card>
              </Link>
            ))
          )}
        </div>

        {/* MAPA STICKY */}
        {!isRestaurant && viewMode === "split" && (
          <div className="w-full lg:w-[400px] xl:w-[450px] h-[400px] lg:h-[calc(100vh-120px)] lg:sticky lg:top-24 rounded-2xl overflow-hidden shadow-lg border border-border/60 shrink-0">
            <MapViewWrapper 
              businesses={filteredBusinesses} 
              selectedCity={selectedCity} 
            />
          </div>
        )}

      </div>
    </Container>
  );
}