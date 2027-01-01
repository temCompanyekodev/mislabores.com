"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useData } from "@/context/data-context";
import { useApp } from "@/context/app-context";
import { Container } from "@/components/layout/container";
import { productImage, productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
import { AddProductButton } from "@/components/add-product-button";
import { MapPin, Star, ArrowRight } from "lucide-react";
export function HomeDiscovery(){
 const ui=useTranslations("MarketUI");
 const {businesses}=useData();const {currency,lang}=useApp();
 const local=businesses;
 const products=local.filter(b=>b.sector==="tiendas").flatMap(shop=>shop.catalog.map((item,index)=>({shop,item,index}))).filter(e=>e.item.type==="product"&&e.item.active!==false);
 return <>
 <Container className="py-10">
 <div className="mb-5 flex items-center justify-between gap-3"><h2 className="font-display text-3xl font-bold">{ui("featured")}</h2><Link href="/negocios" className="inline-flex items-center gap-1 text-sm font-semibold">{ui("all")} <ArrowRight size={16}/></Link></div>
 <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
 {[...local].sort((a,b)=>Number(!!b.isFeatured)-Number(!!a.isFeatured)).slice(0,8).map(b=><Link key={b.slug} href={b.sector==="tiendas"?"/tiendas/"+b.slug:"/negocios/"+b.slug} className="group overflow-hidden rounded-2xl border bg-card">
 <img src={b.cover} alt={b.name} className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105"/>
 <div className="space-y-2 p-3 sm:p-4"><p className="text-xs text-muted-foreground">{b.category}</p><h3 className="font-bold leading-tight">{b.name}</h3><p className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin size={14}/>{b.city}</p>
 {b.rating&&<p className="flex items-center gap-1 text-sm"><Star size={14} className="fill-amber-400 text-amber-400"/>{b.rating}</p>}</div></Link>)}
 </div>
 {!local.length&&<p className="text-muted-foreground">{lang==="fr"?"Aucun commerce disponible.":lang==="en"?"No businesses available.":"No hay negocios disponibles."}</p>}
 </Container>
 {!!products.length&&<Container className="py-8">
 <div className="mb-5 flex items-center justify-between gap-3"><h2 className="font-display text-3xl font-bold">{ui("localProducts")}</h2><Link href="/tiendas" className="inline-flex items-center gap-1 text-sm font-semibold">{ui("more")} <ArrowRight size={16}/></Link></div>
 <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{products.slice(0,8).map(({shop,item,index})=><article key={shop.slug+item.id} className="overflow-hidden rounded-2xl border bg-card">
 <Link href={`/tiendas/${shop.slug}/productos/${item.id}`}><img src={productImage(item,shop,index)} alt={item.name} className="aspect-square w-full object-cover"/></Link>
 <div className="space-y-2 p-3 sm:p-4"><Link href={`/tiendas/${shop.slug}/productos/${item.id}`} className="font-bold hover:underline">{item.name}</Link><Link href={"/tiendas/"+shop.slug} className="block text-xs text-muted-foreground">{shop.name}</Link><p className="font-semibold">{formatAmount(productPrice(item,currency),currency)}</p><AddProductButton item={item} shop={shop}/></div>
 </article>)}</div></Container>}
 </>;
}
