"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/store/use-cart";
import { useTranslations } from "next-intl";
export function CartDrawer(){
 const {items}=useCart(); const t=useTranslations("MarketUI");
 const count=items.reduce((n,i)=>n+i.quantity,0);
 if(!count)return null;
 return <Link href="/carrito" className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-semibold text-primary-foreground shadow-lg"><ShoppingBag size={20}/><span>{t("viewCart")}</span><span className="rounded-full bg-primary-foreground px-2 text-sm text-primary">{count}</span></Link>;
}
