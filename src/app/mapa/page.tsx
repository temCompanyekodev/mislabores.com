// src/app/mapa/page.tsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Search, MapPin, Building2, Star, Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CITIES } from "@/data/db";
import { useData } from "@/context/data-context";
import { useApp } from "@/context/app-context";
import MapViewWrapper from "@/components/map-view-wrapper";

export default function MapaPage() {
  const t = useTranslations("Directory");
  const tCommon = useTranslations("Common");
  const { businesses, sectors } = useData();
  const { city } = useApp();

  // Sincronizamos la ciudad inicial con la que el usuario seleccionó en el Header
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>(
    "todas"
  );
  const [selectedSector, setSelectedSector] = useState("todos");

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((biz) => {
      const matchesSearch =
        biz.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        biz.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCity = selectedCity === "todas" || biz.city.toLowerCase() === selectedCity.toLowerCase();
      const matchesSector = selectedSector === "todos" || biz.sector === selectedSector;
      return matchesSearch && matchesCity && matchesSector;
    });
  }, [businesses, searchTerm, selectedCity, selectedSector]);

  return (
    <main className="flex-1 bg-background">
      {/* Contenedor que ocupa el resto de la pantalla (100vh - altura del Header) */}
      <div className="relative h-[calc(100vh-80px)] w-full overflow-hidden">
        
        {/* MAPA A PANTALLA COMPLETA */}
        <div className="absolute inset-0 z-0">
          <MapViewWrapper businesses={filteredBusinesses} selectedCity={selectedCity} />
        </div>

        {/* SIDEBAR FLOTANTE (Izquierda) */}
        <div className="absolute top-4 left-4 z-10 w-[calc(100%-2rem)] sm:w-96 max-h-[calc(100vh-112px)] bg-background/95 backdrop-blur-md rounded-2xl shadow-2xl border border-border/50 flex flex-col overflow-hidden">
          
          {/* Filtros */}
          <div className="p-4 border-b border-border/50 space-y-3 shrink-0">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder={t("searchPlaceholder")}
                className="pl-9 h-10 rounded-full bg-muted/50 border-transparent focus-visible:ring-2 focus-visible:ring-primary text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
                <select
                  className="w-full h-10 rounded-full border border-input bg-background pl-8 pr-2 py-1 text-xs font-medium focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  <option value="todas">{t("allCities")}</option>
                  {CITIES.map((c) => (
                    <option key={c.code} value={c.label}>{c.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="relative flex-1">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
                <select
                  className="w-full h-10 rounded-full border border-input bg-background pl-8 pr-2 py-1 text-xs font-medium focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                >
                  <option value="todos">{t("allSectors")}</option>
                  {sectors.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Lista de Negocios */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredBusinesses.length === 0 ? (
              <div className="py-12 text-center text-muted-foreground text-sm flex flex-col items-center">
                <Store className="size-8 mb-2 opacity-30" />
                {t("noResultsTitle")}
              </div>
            ) : (
              filteredBusinesses.map((biz) => (
                <Link 
                  key={biz.slug} 
                  href={`/negocios/${biz.slug}`} 
                  className="block group"
                >
                  <div className="flex gap-3 p-2 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border/50">
                    <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-muted">
                      <Image 
                        src={biz.cover} 
                        alt={biz.name} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform" 
                        sizes="64px" 
                      />
                    </div>
                    <div className="flex flex-col justify-center flex-1 min-w-0">
                      <h3 translate="no" className="font-bold text-sm truncate group-hover:text-primary transition-colors">
                        {biz.name}
                      </h3>
                      <p className="text-xs text-muted-foreground truncate">
                        {biz.category} · {biz.city}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="flex items-center text-xs font-semibold">
                          <Star className="size-3 fill-amber-400 text-amber-400 mr-1" /> 
                          {biz.rating}
                        </span>
                        {biz.isOpen ? (
                          <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20 text-[10px] px-1.5 py-0 h-4 border-0">
                            {tCommon("open")}
                          </Badge>
                        ) : (
                          <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20 text-[10px] px-1.5 py-0 h-4 border-0">
                            {tCommon("closed")}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

      </div>
    </main>
  );
}