"use client";
import { ImageIcon } from "lucide-react";
import { useData } from "@/context/data-context";
import { productImage } from "@/lib/shop-products";
import type { CartItem } from "@/store/use-cart";
export function CartItemImage({item}:{item:CartItem}){
 const {businesses}=useData();
 const business=businesses.find(b=>b.slug===item.restaurantSlug);
 const original=business?.catalog.find(i=>i.id===item.id.split("::")[0]);
 const src=item.image || item.images?.[0] || (business&&original?productImage(original,business,business.catalog.indexOf(original)):business?.cover);
 return <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl border bg-muted sm:size-24">
 {src?<img src={src} alt={item.name} className="h-full w-full object-cover"/>:<ImageIcon size={24} className="text-muted-foreground"/>}
 </div>;
}
