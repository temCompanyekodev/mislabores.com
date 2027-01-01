// src/components/ui/business-tabs.tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Scissors, ShoppingBag, Clock, CalendarCheck } from "lucide-react";
import { CatalogItem, Business } from "@/lib/types";
import { RestaurantMenu } from "@/components/restaurant-menu";
import { CartDrawer } from "@/components/cart-drawer";
import { BookingSheet } from "@/components/booking/booking-sheet";
import { useApp } from "@/context/app-context";
import { ShopCatalog } from "@/components/shop-catalog";
import { formatPrice } from "@/lib/format";

export function BusinessTabs({ business }: { business: Business }) {
  const [activeTab, setActiveTab] = useState("catalogo");
  const tBiz = useTranslations("Business");

  const isRestaurant = business.sector === "restaurantes";
  const services = business.catalog.filter((i) => i.type === "service");
  const products = business.catalog.filter((i) => i.type === "product");
  const hasItems = business.catalog.length > 0;

  const mainTabLabel = 
    isRestaurant ? tBiz("viewDigitalMenu") : 
    business.sector === "tiendas" ? tBiz("productsTitle") : tBiz("servicesTitle");

  if (business.sector === "tiendas") return <ShopCatalog business={business} />;

  return (
    <>
      {isRestaurant && <CartDrawer />}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        
        <div className="mb-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <TabsList className="h-10 w-max justify-start rounded-full bg-transparent p-0 gap-2">
            <TabsTrigger 
              value="catalogo" 
              className="rounded-full border border-border bg-background px-6 text-sm data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:border-foreground"
            >
              {mainTabLabel}
            </TabsTrigger>
            <TabsTrigger 
              value="info" 
              className="rounded-full border border-border bg-background px-6 text-sm data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:border-foreground"
            >
              {tBiz("additionalInfo")}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="catalogo" className="space-y-8 focus-visible:outline-none">
          {!hasItems && (
            <div className="py-12 text-center text-muted-foreground border border-dashed rounded-xl">
              Este negocio aún no ha subido su catálogo.
            </div>
          )}

          {isRestaurant ? (
            <RestaurantMenu business={business} />
          ) : (
            <div className="flex flex-col">
              {services.length > 0 && (
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                    <Scissors className="size-5 text-muted-foreground" /> {tBiz("servicesTitle")}
                  </h3>
                  <div className="flex flex-col border-t border-border/60">
                    {services.map((item) => (
                      <CatalogRow key={item.id} item={item} business={business} />
                    ))}
                  </div>
                </div>
              )}

              {products.length > 0 && (
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold mt-8">
                    <ShoppingBag className="size-5 text-muted-foreground" /> {tBiz("productsTitle")}
                  </h3>
                  <div className="flex flex-col border-t border-border/60">
                    {products.map((item) => (
                      <CatalogRow key={item.id} item={item} business={business} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="info" className="focus-visible:outline-none">
          <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none">
            <h3 className="text-xl font-semibold mb-2">{tBiz("aboutTitle")}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {business.description}
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}

function CatalogRow({ item, business }: { item: CatalogItem; business: Business }) {
  const { currency } = useApp();
  const tBiz = useTranslations("Business");

  const isService = item.type === "service";
  const duration = item.duration ?? 60;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border/60 py-4 px-2 gap-3 sm:gap-4">
      
      {/* ✅ Imagen del servicio/producto */}
      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted shrink-0 self-start sm:self-center">
        {item.image ? (
          <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
        ) : (
          <div className="flex items-center justify-center h-full">
            {isService ? (
              <Scissors className="size-5 text-muted-foreground/30" />
            ) : (
              <ShoppingBag className="size-5 text-muted-foreground/30" />
            )}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p translate="no" className="font-semibold text-foreground text-base">{item.name}</p>
        {item.description && (
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        )}
        <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
          {isService && (
            <span className="flex items-center gap-1">
              <Clock className="size-3" /> {duration} min
            </span>
          )}
          <span className="text-base font-bold text-foreground">
            {tBiz("from")} {formatPrice(item.prices, currency)}
          </span>
        </div>
      </div>

      {/* ✅ Botón de acción */}
      <div className="shrink-0 self-start sm:self-center">
        {isService ? (
          <BookingSheet
            business={business}
            preselectedService={item}
            trigger={
              <Button
                size="sm"
                className="rounded-full px-5 h-9 bg-[#25D366] hover:bg-[#20ba56] text-white font-semibold gap-1.5"
              >
                <CalendarCheck className="size-3.5" /> Reservar
              </Button>
            }
          />
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="rounded-full px-6 border-border/80 hover:bg-foreground hover:text-background"
          >
            Comprar
          </Button>
        )}
      </div>
    </div>
  );
}