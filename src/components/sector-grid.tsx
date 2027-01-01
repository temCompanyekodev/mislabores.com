// src/components/sector-grid.tsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Star, BadgeCheck, CheckCircle2, XCircle, Store } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BUSINESSES, CITIES } from "@/data/db";

export function SectorGrid({ sectorSlug }: { sectorSlug: string }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("todas");

  // Filtramos primero por el sector actual, y luego por búsqueda y ciudad
  const filteredBusinesses = useMemo(() => {
    return BUSINESSES.filter((biz) => {
      // 1. Filtro base: Solo mostrar los del sector
      if (biz.sector !== sectorSlug) return false;

      // 2. Filtro de búsqueda
      const matchesSearch = 
        biz.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        biz.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 3. Filtro de ciudad
      const matchesCity = selectedCity === "todas" || biz.city.toLowerCase() === selectedCity.toLowerCase();

      return matchesSearch && matchesCity;
    });
  }, [sectorSlug, searchTerm, selectedCity]);

  return (
    <Container className="py-8">
      
      {/* BARRA DE FILTROS */}
      <div className="mb-8 flex flex-col md:flex-row gap-3 items-center justify-between bg-muted/30 p-3 rounded-2xl border border-border/50">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input 
            placeholder="Buscar por nombre o categoría..." 
            className="pl-12 h-12 rounded-full bg-background border-transparent focus-visible:ring-2 focus-visible:ring-primary shadow-sm text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative w-full md:w-[250px] shrink-0">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <select 
            className="w-full h-12 rounded-full border border-input bg-background pl-11 pr-4 py-2 text-sm font-medium focus:ring-2 focus:ring-primary outline-none cursor-pointer appearance-none"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="todas">Todas las ciudades</option>
            {CITIES.map(c => <option key={c.code} value={c.label}>{c.label}</option>)}
          </select>
        </div>
      </div>

      {/* CONTADOR DE RESULTADOS */}
      <div className="mb-6 text-sm font-semibold text-muted-foreground">
        Mostrando <span className="text-foreground">{filteredBusinesses.length}</span> resultados
      </div>

      {/* GRID DE NEGOCIOS */}
      {filteredBusinesses.length === 0 ? (
        <div className="py-24 flex flex-col items-center justify-center text-center bg-muted/20 rounded-3xl border border-dashed">
          <Store className="size-12 text-muted-foreground/40 mb-4" />
          <p className="text-lg font-bold text-foreground">No se encontraron negocios</p>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            Prueba cambiando los filtros de búsqueda o la ubicación.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBusinesses.map((biz) => (
            <Link key={biz.slug} href={`/negocios/${biz.slug}`} className="group block h-full">
              <Card className="overflow-hidden border border-border/50 bg-card p-0 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 h-full rounded-2xl flex flex-col">
                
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
                      {biz.catalog.length} ítems
                    </span>
                    <span className="text-xs font-bold text-primary group-hover:underline">
                      Ver ficha &rarr;
                    </span>
                  </div>
                </div>

              </Card>
            </Link>
          ))}
        </div>
      )}
    </Container>
  );
}