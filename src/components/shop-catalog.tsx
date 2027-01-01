"use client";
import { useMemo, useState } from "react";
import { Search, ShoppingBag, Plus, Share2 } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCart } from "@/store/use-cart";
import type { Business } from "@/lib/types";
import { useApp } from "@/context/app-context";
import { useClientDatabase } from "@/services/client-repository";
import { formatAmount } from "@/lib/format";
export function ShopCatalog({business}: {business:Business}) {
  const db = useClientDatabase();
  const shop = db?.clients.find(c=>c.business.slug===business.slug)?.business ?? business;
  const {currency} = useApp();
  const ui=useTranslations("MarketUI");const {addItem}=useCart();
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState("all");
  const [sort,setSort] = useState("default");
  const [limit,setLimit] = useState(12);
  const items = useMemo(()=>shop.catalog.filter(i=>i.type==="product" && i.active!==false),[shop.catalog]);
  const categories = Array.from(new Set(items.map(i=>i.category || shop.category)));
  const price = (i: typeof items[number]) => currency === "EUR" ? i.prices?.EUR ?? (i.price ?? i.prices?.XAF ?? 0)/655.957 : currency === "USD" ? i.prices?.USD ?? (i.price ?? i.prices?.XAF ?? 0)/600 : i.prices?.XAF ?? i.price ?? 0;
  const filtered = items.filter(i=>(category==="all" || (i.category || shop.category)===category) && (i.name+" "+(i.description || "")).toLowerCase().includes(search.toLowerCase()));
  if(sort!=="default") filtered.sort((a,b)=>sort==="asc" ? price(a)-price(b) : price(b)-price(a));
  async function share() {
    const url = window.location.href.split("#")[0] + "#catalogo";
    if (navigator.share) { try { await navigator.share({title:shop.name,url}); } catch {} }
    else if(navigator.clipboard) await navigator.clipboard.writeText(url);
  }
  return <section>
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tienda · Mis Labores</p><h2 className="mt-1 font-display text-3xl font-bold">Catálogo de productos</h2></div><button onClick={share} className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"><Share2 size={16}/> Compartir tienda</button></div>
    <div className="my-5 flex flex-wrap gap-2">
      <label className="flex min-w-40 flex-1 items-center gap-2 rounded-xl border px-3"><Search size={17}/><input className="h-11 w-full bg-transparent outline-none" placeholder="Buscar productos" value={search} onChange={e=>{setSearch(e.target.value);setLimit(12)}}/></label>
      <select className="rounded-xl border bg-background px-3 text-sm" value={category} onChange={e=>setCategory(e.target.value)} aria-label="Categoría"><option value="all">Todas las categorías</option>{categories.map(c=><option key={c}>{c}</option>)}</select>
      <select className="rounded-xl border bg-background px-3 text-sm" value={sort} onChange={e=>setSort(e.target.value)} aria-label="Ordenar productos"><option value="default">Ordenar</option><option value="asc">Precio menor</option><option value="desc">Precio mayor</option></select>
    </div>
    <p className="mb-3 text-sm text-muted-foreground">{filtered.length} productos</p>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
    {filtered.slice(0,limit).map(i=><article key={i.id} className="overflow-hidden rounded-2xl border bg-card">
      <div className="flex aspect-square items-center justify-center overflow-hidden bg-muted">{i.image || i.images?.[0] ? <img src={i.image || i.images?.[0]} alt={i.name} className="h-full w-full object-cover"/> : <ShoppingBag className="size-10 text-muted-foreground"/>}</div>
      <div className="space-y-2 p-3"><h3 className="font-semibold leading-tight">{i.name}</h3>{i.description && <p className="line-clamp-2 text-xs text-muted-foreground">{i.description}</p>}<p className="font-bold">{formatAmount(price(i),currency)}</p>
      {i.options?.sizes?.length||i.options?.colors?.length?<Link href={`/tiendas/${shop.slug}/productos/${i.id}`} className="flex items-center justify-center rounded-lg border px-2 py-2 text-xs font-semibold">{ui("choose")}</Link>:<button onClick={()=>addItem(i,shop)} className="flex w-full items-center justify-center gap-1 rounded-lg bg-primary px-2 py-2 text-xs font-semibold text-primary-foreground"><Plus size={15}/> {ui("add")}</button>}</div>
    </article>)}</div>
    {filtered.length===0 && <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">No hay productos con estos filtros.</p>}
    {filtered.length>limit && <button className="mt-5 rounded-full border px-6 py-2 font-semibold" onClick={()=>setLimit(n=>n+12)}>Ver más productos</button>}
  </section>;
}
