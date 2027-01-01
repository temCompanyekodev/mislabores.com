// src/components/restaurant-menu.tsx
"use client";

import { Business } from "@/lib/types";
import { useCart } from "@/store/use-cart";
import { Button } from "@/components/ui/button";
import { Plus, Flame, UtensilsCrossed } from "lucide-react";
import Image from "next/image";
import { FullMenuDrawer } from "./full-menu-drawer";
import { useApp } from "@/context/app-context";
import { formatPrice } from "@/lib/format";

export function RestaurantMenu({ business }: { business: Business }) {
  const { addItem } = useCart();
  const { currency } = useApp();
  const dishes = business.catalog.filter((i) => i.type === "dish");

  if (dishes.length === 0) {
    return (
      <div className="py-12 sm:py-16 text-center text-muted-foreground border border-dashed rounded-xl bg-muted/20 px-4">
        <UtensilsCrossed className="size-10 mx-auto text-muted-foreground/50 mb-3" />
        <p className="text-sm sm:text-base">Este restaurante aún no ha actualizado su carta digital.</p>
      </div>
    );
  }

  const [featuredDish, ...restOfDishes] = dishes;
  const previewDishes = restOfDishes.slice(0, 4);

  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* PLATO DESTACADO */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white shadow-xl">
        <div className="absolute inset-0">
          <Image
            src={featuredDish.image || business.cover} 
            alt={featuredDish.name}
            fill
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
        </div>
        
        <div className="relative z-10 p-5 sm:p-8 md:p-10 flex flex-col justify-end min-h-[260px] sm:min-h-[300px]">
          <div className="inline-flex items-center gap-1.5 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold w-fit mb-3 sm:mb-4 shadow-lg">
            <Flame className="size-3.5 sm:size-4" /> Recomendación del Chef
          </div>
          
          <h3 translate="no" className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 font-display leading-tight">
            {featuredDish.name}
          </h3>
          
          {featuredDish.description && (
            <p className="text-white/80 text-sm sm:text-base max-w-lg line-clamp-2">
              {featuredDish.description}
            </p>
          )}
          
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <span className="text-2xl sm:text-3xl font-bold">
              {formatPrice(featuredDish.prices, currency)}
            </span>
            <Button 
              onClick={() => addItem(featuredDish, business)}
              className="w-full sm:w-auto rounded-full bg-white text-black hover:bg-gray-100 font-bold px-6 h-11 sm:h-12 gap-2 text-sm sm:text-base shadow-md"
            >
              <Plus className="size-4 sm:size-5" /> Añadir al Pedido
            </Button>
          </div>
        </div>
      </div>

      {/* CARTA PREVIA */}
      <div>
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h3 className="text-xl sm:text-2xl font-bold font-display tracking-tight flex items-center gap-2">
            <UtensilsCrossed className="size-5 sm:size-6 text-primary" /> Nuestra Carta
          </h3>
          <span className="text-xs sm:text-sm text-muted-foreground font-medium bg-muted px-2.5 py-1 rounded-full">
            {dishes.length} platos
          </span>
        </div>
        
        <div className="grid gap-3 sm:gap-6 grid-cols-1 md:grid-cols-2">
          {previewDishes.map((dish) => (
            <div 
              key={dish.id}
              className="group flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl border border-border/60 bg-card hover:border-primary/50 hover:shadow-lg transition-all"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-muted">
                {dish.image ? (
                  <Image src={dish.image} alt={dish.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                ) : (
                  <div className="flex items-center justify-center h-full w-full bg-muted/50">
                    <UtensilsCrossed className="size-6 sm:size-8 text-muted-foreground/30" />
                  </div>
                )}
              </div>
              
              <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
                <div>
                  <h4 translate="no" className="font-bold text-sm sm:text-base text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-1">
                    {dish.name}
                  </h4>
                  {dish.description && (
                    <p className="text-[11px] sm:text-xs text-muted-foreground line-clamp-2 mt-1">
                      {dish.description}
                    </p>
                  )}
                </div>
                
                <div className="flex items-center justify-between mt-2 gap-2">
                  <span className="font-bold text-base sm:text-lg text-foreground">
                    {formatPrice(dish.prices, currency)}
                  </span>
                  <Button 
                    size="sm" 
                    onClick={() => addItem(dish, business)}
                    className="rounded-full h-8 px-3 gap-1 shadow-sm bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors shrink-0"
                  >
                    <Plus className="size-3.5 sm:size-4" /> Añadir
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 sm:mt-8 flex justify-center">
          <FullMenuDrawer business={business} />
        </div>
      </div>
    </div>
  );
}