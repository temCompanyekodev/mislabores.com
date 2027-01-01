"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X, MapPin, ArrowLeft, Store, Star, Share2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { AddProductButton } from "@/components/add-product-button";
import { BusinessReviews } from "@/components/business-reviews";
import { useApp } from "@/context/app-context";
import { useData } from "@/context/data-context";
import { getMarketLabels } from "@/lib/market-labels";
import { productImage, productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
export function Marketplace({slug}:{slug?:string}) {
 const {businesses}=useData();const {lang,currency}=useApp();const t=getMarketLabels(lang);
 const shops=useMemo(()=>businesses.filter(b=>b.sector==="tiendas"),[businesses]);
 const shop=shops.find(b=>b.slug===slug);
 const [query,setQuery]=useState("");const [city,setCity]=useState("all");const [store,setStore]=useState("all");
 const [category,setCategory]=useState("all");const [sort,setSort]=useState("recommended");const [max,setMax]=useState("");
 const [limit,setLimit]=useState(12);const [shopLimit,setShopLimit]=useState(4);const filters=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get("ciudad");if(value)setCity(value)},[]);
 const entries=shops.flatMap(s=>s.catalog.map((item,index)=>({shop:s,item,index}))).filter(e=>e.item.type==="product"&&e.item.active!==false);
 const scoped=entries.filter(e=>(!slug||e.shop.slug===slug)&&(store==="all"||e.shop.slug===store)&&(city==="all"||e.shop.city===city));
 const categories=Array.from(new Set(scoped.map(e=>e.item.category||e.shop.category))).sort();
 const results=scoped.filter(e=>(category==="all"||(e.item.category||e.shop.category)===category)&&(!max||productPrice(e.item,currency)<=Number(max))&&[e.item.name,e.item.description,e.shop.name,e.shop.city].join(" ").toLowerCase().includes(query.toLowerCase().trim()));
 if(sort!=="recommended")results.sort((a,b)=>(productPrice(a.item,currency)-productPrice(b.item,currency))*(sort==="low"?1:-1));
 const cities=Array.from(new Set(shops.map(s=>s.city))).sort();
 const reset=()=>{setQuery("");setCity("all");setStore("all");setCategory("all");setMax("");setSort("recommended");setLimit(12)};
 const fields=<div className="space-y-5">
  <div><label className="mb-2 block text-sm font-semibold">{t.search}</label><div className="flex items-center gap-2 rounded-lg border bg-background px-3"><Search size={16}/><input value={query} onChange={e=>{setQuery(e.target.value);setLimit(12)}} className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder={t.search}/></div></div>
  {!slug && <><label className="block text-sm font-semibold">{t.allShops}<select value={store} onChange={e=>{setStore(e.target.value);setCategory("all");setLimit(12)}} className="mt-2 h-10 w-full rounded-lg border bg-background px-2 font-normal"><option value="all">{t.allShops}</option>{shops.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>
  <label className="block text-sm font-semibold">{t.allCities}<select value={city} onChange={e=>{setCity(e.target.value);setStore("all");setCategory("all");setLimit(12)}} className="mt-2 h-10 w-full rounded-lg border bg-background px-2 font-normal"><option value="all">{t.allCities}</option>{cities.map(c=><option key={c}>{c}</option>)}</select></label></>}
  <div><p className="mb-2 text-sm font-semibold">{t.allCategories}</p><div className="space-y-2">{["all",...categories].map(c=><label key={c} className="flex items-center gap-2 text-sm"><input type="radio" name="category" checked={category===c} onChange={()=>{setCategory(c);setLimit(12)}}/>{c==="all"?t.allCategories:c}</label>)}</div></div>
  <label className="block text-sm font-semibold"> {lang==="en"?"Maximum price":lang==="fr"?"Prix maximum":"Precio máximo"} ({currency})<input type="number" min="0" value={max} onChange={e=>{setMax(e.target.value);setLimit(12)}} className="mt-2 h-10 w-full rounded-lg border bg-background px-3 font-normal" placeholder="—"/></label>
  <button onClick={reset} className="text-sm underline text-muted-foreground">{t.reset}</button>
 </div>;
 async function share(){const url=window.location.href.split("?")[0];if(navigator.share){try{await navigator.share({title:shop?.name,url});return}catch{}}if(navigator.clipboard)await navigator.clipboard.writeText(url)}
 if(slug&&!shop)return <Container className="py-12"><Link href="/tiendas">{t.back}</Link></Container>;
 return <main className="min-h-screen bg-background pb-16">
  <section className="border-b bg-muted/25"><Container className="py-7">
   {shop?<><Link href="/tiendas" className="inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft size={16}/>{t.back}</Link>
   <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center"><img src={shop.cover} alt="" className="h-28 w-full rounded-xl object-cover sm:w-44"/><div><p className="text-sm text-muted-foreground">{shop.category}</p><h1 className="font-display text-3xl font-bold sm:text-4xl">{shop.name}</h1><p className="mt-1 flex items-center gap-2 text-sm"><MapPin size={15}/>{shop.city} · {shop.address}</p><button onClick={share} className="mt-2 inline-flex items-center gap-1 text-sm underline"><Share2 size={14}/>{t.share}</button></div></div></>:
   <><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Mis Labores</p><h1 className="mt-2 font-display text-4xl font-bold">{t.market}</h1><p className="mt-2 text-muted-foreground">{t.intro}</p></>}
  </Container></section>
  <Container className="py-6">
   {!slug && <section className="mb-8">
    <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-bold">{t.shopsTitle}</h2>
    {shops.length>4 && <button onClick={()=>setShopLimit(n=>n>=shops.length?4:n+4)} className="rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-muted">{shopLimit>=shops.length ? (lang==="en"?"Show less":lang==="fr"?"Voir moins":"Ver menos") : (lang==="en"?"See more":lang==="fr"?"Voir plus":"Ver más")}</button>}</div>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
    {shops.slice(0,shopLimit).map(s=><Link key={s.slug} href={"/tiendas/"+s.slug} className="flex min-w-0 items-center gap-3 rounded-xl border bg-card p-3 hover:bg-muted"><img src={s.cover} alt="" className="size-12 shrink-0 rounded-full object-cover"/><div className="min-w-0"><p className="truncate text-sm font-semibold">{s.name}</p><p className="text-xs text-muted-foreground">{s.city}</p></div></Link>)}
    </div></section>}
   <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">
    <aside className="hidden self-start rounded-xl border bg-card p-5 lg:block"><h2 className="mb-5 text-lg font-bold">{lang==="en"?"Filters":lang==="fr"?"Filtres":"Filtros"}</h2>{fields}</aside>
    <section className="min-w-0">
     <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-2xl font-bold">{t.products}</h2><p className="text-sm text-muted-foreground">{results.length} {t.results}</p></div>
      <div className="flex items-center gap-2"><button onClick={()=>filters.current?.showModal()} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm lg:hidden"><SlidersHorizontal size={16}/> {lang==="en"?"Filters":lang==="fr"?"Filtres":"Filtros"}</button>
      <select aria-label={t.sort} value={sort} onChange={e=>setSort(e.target.value)} className="h-10 rounded-lg border bg-background px-2 text-sm"><option value="recommended">{t.popular}</option><option value="low">{t.low}</option><option value="high">{t.high}</option></select></div>
     </div>
     <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {results.slice(0,limit).map(e=><article key={e.shop.slug+e.item.id} className="overflow-hidden rounded-xl border bg-card">
       <Link href={`/tiendas/${e.shop.slug}/productos/${e.item.id}`} className="group block">
        <div className="overflow-hidden bg-muted"><img src={productImage(e.item,e.shop,e.index)} alt={e.item.name} className="aspect-square w-full object-cover transition-transform group-hover:scale-105"/></div>
        <div className="space-y-1 p-3 sm:p-4"><p className="text-xs text-muted-foreground">{e.item.category||e.shop.category}</p><h3 className="font-semibold leading-tight">{e.item.name}</h3><p className="pt-1 text-lg font-bold">{formatAmount(productPrice(e.item,currency),currency)}</p></div>
       </Link><div className="mx-3 mb-3 flex flex-wrap items-center justify-between gap-2"><Link href={"/tiendas/"+e.shop.slug} className="flex items-center gap-1 text-xs text-muted-foreground hover:underline"><Store size={14}/>{e.shop.name}</Link><Link href={`/tiendas/${e.shop.slug}/productos/${e.item.id}`} className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:bg-muted">{lang==="en"?"View more":lang==="fr"?"Voir plus":"Ver más"}</Link></div><div className="space-y-1 px-3 pb-3"><AddProductButton item={e.item} shop={e.shop}/></div>
      </article>)}
     </div>
     {!results.length&&<p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">{t.empty}</p>}
     {results.length>limit&&<button onClick={()=>setLimit(n=>n+12)} className="mx-auto mt-6 block rounded-lg border px-6 py-3 font-semibold">{t.more}</button>}
    </section>
   </div>
   {shop && <div className="mt-10"><BusinessReviews slug={shop.slug}/></div>}
  </Container>
  <dialog ref={filters} className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-80 max-w-[90vw] overflow-y-auto border-r bg-background p-5 text-foreground backdrop:bg-black/40">
   <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-bold">{lang==="en"?"Filters":lang==="fr"?"Filtres":"Filtros"}</h2><button onClick={()=>filters.current?.close()} aria-label={t.close}><X/></button></div>
   {fields}<button onClick={()=>filters.current?.close()} className="mt-6 w-full rounded-lg bg-primary p-3 text-primary-foreground">{t.results} · {results.length}</button>
  </dialog>
 </main>
}
