// src/components/full-menu-drawer.tsx
"use client";

import { useState } from "react";
import { UtensilsCrossed, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart } from "@/store/use-cart";
import { Business } from "@/lib/types";
import Image from "next/image";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "XAF",
    maximumFractionDigits: 0,
  }).format(price).replace("XAF", "FCFA");
};

export function FullMenuDrawer({ business }: { business: Business }) {
  const [isOpen, setIsOpen] = useState(false);
  const { addItem } = useCart();
  
  const dishes = business.catalog.filter((i) => i.type === "dish");

  if (dishes.length === 0) return null;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          className="w-full sm:w-auto rounded-full h-14 px-10 font-bold text-base gap-2 border-primary/50 text-primary hover:bg-primary/5 transition-colors shadow-sm"
        >
          <UtensilsCrossed className="size-5" />
          Abrir Carta Completa
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full sm:max-w-lg flex flex-col p-0 bg-[#fdfbf7]">
        {/* Cabecera Estilo Menú */}
        <SheetHeader className="p-8 border-b border-border/60 bg-white">
          <SheetTitle className="flex flex-col items-center gap-2 text-center">
            <span className="font-display text-3xl font-bold text-foreground">Carta Digital</span>
            <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              {business.name}
            </span>
          </SheetTitle>
        </SheetHeader>

        {/* Lista de Platos con Fotos */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
          {dishes.map((dish) => (
            <div 
              key={dish.id} 
              className="flex gap-4 py-5 border-b border-border/40 last:border-0 hover:bg-white/50 transition-colors rounded-xl px-2"
            >
              {/* Imagen del plato */}
              <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-muted border border-border/50">
                {dish.image ? (
                  <Image src={dish.image} alt={dish.name} fill className="object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full w-full">
                    <UtensilsCrossed className="size-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>

              {/* Texto del plato */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-base text-foreground">{dish.name}</h4>
                  {dish.description && (
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <p className="font-bold text-primary text-base">
                    {formatPrice(dish.prices?.XAF ?? dish.price ?? 0)}
                  </p>
                  <Button 
                    onClick={() => addItem(dish, business)}
                    size="sm"
                    className="rounded-full h-8 px-4 gap-1.5 bg-foreground text-background hover:bg-foreground/80"
                  >
                    <Plus className="size-3.5" /> Añadir
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer del sidebar */}
        <div className="p-6 border-t bg-white">
          <Button 
            onClick={() => setIsOpen(false)} 
            className="w-full rounded-full h-12 font-semibold shadow-sm"
          >
            Volver a la ficha
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}