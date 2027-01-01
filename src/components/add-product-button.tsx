"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import type { Business, CatalogItem } from "@/lib/types";
import { useCart } from "@/store/use-cart";
export function AddProductButton({item,shop}:{item:CatalogItem;shop:Business}){
 const ui=useTranslations("MarketUI");
 const {addItem}=useCart();const [added,setAdded]=useState(false);
 const variants=!!(item.options?.sizes?.length||item.options?.colors?.length);
 if(variants)return <Link href={`/tiendas/${shop.slug}/productos/${item.id}`} className="flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold"><ShoppingCart size={16}/> {ui("choose")}</Link>;
 return <><button onClick={()=>{if(addItem(item,shop))setAdded(true)}} className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"><ShoppingCart size={16}/>{added?ui("addAnother"):ui("add")}</button>
 {added&&<Link href="/carrito" className="text-xs underline">{ui("viewCart")}</Link>}</>;
}
