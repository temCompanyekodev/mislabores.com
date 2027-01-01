// src/app/negocios/page.tsx
"use client";

import { useState, useMemo, useEffect } from "react"; // <-- Añadido useEffect
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  Search, MapPin, Star, BadgeCheck, LayoutGrid, Map as MapIcon,
  CheckCircle2, XCircle, Store, Building2, ArrowRight, Plus
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CITIES } from "@/data/db";
import { useData } from "@/context/data-context";
import MapViewWrapper from "@/components/map-view-wrapper";

const ITEMS_PER_PAGE = 12; // Cantidad de negocios a mostrar inicialmente y por cada clic

export default function DirectorioPage() {
  const t = useTranslations("Directory");
  const tCommon = useTranslations("Common");
  const { businesses, sectors } = useData();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("todas");
  const [selectedSector, setSelectedSector] = useState<string>("todos");
  const [viewMode, setViewMode] = useState<"split" | "grid">("grid");
  
  // ✅ Estado para controlar cuántos negocios estamos mostrando
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  useEffect(()=>{const p=new URLSearchParams(window.location.search);setSearchTerm(p.get("q")||"");const sector=p.get("sector");if(sector==="restaurantes"||sector==="tiendas"||sector==="servicios")setSelectedSector(sector);const city=p.get("ciudad")?.trim();if(city){const match=CITIES.find(c=>c.code===city.toLowerCase()||c.label.toLowerCase()===city.toLowerCase());setSelectedCity(match?.label||city)}},[]);

  // ✅ Filtramos todos los negocios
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

  // ✅ Reseteamos el contador si el usuario cambia los filtros
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [searchTerm, selectedCity, selectedSector]);

  // ✅ Seleccionamos solo los que se van a renderizar en la pantalla
  const visibleBusinesses = filteredBusinesses.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  return (
    <main className="flex-1 bg-background min-h-screen">

      {/* BARRA STICKY */}
      <div className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur-md border-b border-border/40 py-4 shadow-sm">
        <Container className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative flex-1 w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              placeholder={t("searchPlaceholder")}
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
                <option value="todas">{t("allCities")}</option>
                {CITIES.map(c => <option key={c.code} value={c.label}>{c.label}</option>)}
              </select>
            </div>

            <div className="relative shrink-0">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <select
                className="h-11 rounded-full border border-input bg-background pl-9 pr-4 py-2 text-sm font-medium focus:ring-2 focus:ring-primary outline-none cursor-pointer appearance-none"
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
              >
                <option value="todos">{t("allSectors")}</option>
                {sectors.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </div>

            <div className="hidden lg:flex bg-muted p-1 rounded-full border ml-2 shrink-0">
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
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h1 className="font-display text-3xl font-bold">Explorar negocios</h1><Link href="/mapa" className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold"><MapIcon size={16}/> Ver todos en el mapa</Link></div>
        {/* Contador optimizado */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold text-muted-foreground">
            {filteredBusinesses.length > 0 
              ? `Mostrando ${Math.min(visibleCount, filteredBusinesses.length)} de ${filteredBusinesses.length} resultados`
              : t("showingResults", { count: 0 })}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* GRID DE NEGOCIOS */}
          <div className={`flex-1 w-full grid gap-4 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"}`}>
            {filteredBusinesses.length === 0 ? (
              <div className="col-span-full py-24 flex flex-col items-center justify-center text-center bg-muted/20 rounded-3xl border border-dashed">
                <Store className="size-12 text-muted-foreground/40 mb-4" />
                <p className="text-lg font-bold text-foreground">{t("noResultsTitle")}</p>
                <p className="text-sm text-muted-foreground mt-1 max-w-sm">{t("noResultsDesc")}</p>
              </div>
            ) : (
              // ✅ Usamos visibleBusinesses en lugar de filteredBusinesses
              visibleBusinesses.map((biz) => (
                <Link key={biz.slug} href={biz.sector==="tiendas" ? `/tiendas/${biz.slug}` : `/negocios/${biz.slug}`} className="group flex items-center gap-4 rounded-full border bg-card p-3 pr-5 transition hover:border-foreground/40 hover:shadow-md">
                  <Image src={biz.cover} alt="" width={72} height={72} className="size-16 shrink-0 rounded-full object-cover sm:size-20"/>
                  <div className="min-w-0 flex-1"><h3 className="truncate font-bold">{biz.name}</h3><p className="truncate text-sm text-muted-foreground">{biz.category} · {biz.city}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><Star size={13} className="fill-amber-400 text-amber-400"/>{biz.rating ?? "—"} · {biz.catalog.length} productos o servicios</p></div><ArrowRight size={17} className="shrink-0 text-muted-foreground"/>
                </Link>
              ))
            )}
          </div>

          {/* MAPA STICKY */}
          {viewMode === "split" && (
            <div className="w-full lg:w-[400px] xl:w-[450px] h-[400px] lg:h-[calc(100vh-120px)] lg:sticky lg:top-24 rounded-2xl overflow-hidden shadow-lg border border-border/60 shrink-0">
              {/* El mapa sigue mostrando TODOS los resultados filtrados, no solo los visibles */}
              <MapViewWrapper businesses={filteredBusinesses} selectedCity={selectedCity} />
            </div>
          )}
        </div>

        {/* ✅ BOTÓN CARGAR MÁS */}
        {visibleCount < filteredBusinesses.length && (
          <div className="mt-12 flex justify-center pb-10">
            <Button 
              onClick={handleLoadMore}
              size="lg"
              className="rounded-full h-14 px-8 text-base font-bold shadow-xl shadow-primary/20 gap-2"
            >
              <Plus className="size-5" />
              Cargar más negocios
            </Button>
          </div>
        )}

        {/* CTA */}
        <div className="mt-20 mb-10 relative overflow-hidden rounded-3xl bg-primary/5 border border-primary/20 px-6 py-12 sm:px-12 sm:py-16 text-center">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 size-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 size-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
            <div className="grid size-16 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg mb-6">
              <Store className="size-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">{t("claimTitle")}</h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground">{t("claimDesc")}</p>
            <Button asChild size="lg" className="mt-8 rounded-full px-8 h-12 text-base shadow-lg shadow-primary/20">
              <Link href="/para-negocios" className="flex items-center gap-2">
                {t("claimButton")} <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

      </Container>
    </main>
  );
}