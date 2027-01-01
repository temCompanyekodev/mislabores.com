"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ShoppingCart, Globe, Coins, Menu } from "lucide-react";
import { useData } from "@/context/data-context";
import { useApp } from "@/context/app-context";
import { usePlatformSettings } from "@/services/platform-settings";
import { getMarketLabels } from "@/lib/market-labels";
import { useCart } from "@/store/use-cart";
import { LANGUAGES, CURRENCIES } from "@/data/db";
import { Container } from "./container";
import { SidebarPreferences } from "./sidebar-preferences";
import { TopHeader } from "./top-header";
export function SiteHeader(){
 const ui=useTranslations("MarketUI");
 const {lang,setLang,currency,setCurrency}=useApp();const t=getMarketLabels(lang);
 const {businesses}=useData();const settings=usePlatformSettings();const pathname=usePathname();
 const more=useRef<HTMLDialogElement>(null);const count=useCart(s=>s.items.reduce((n,i)=>n+i.quantity,0));
 const professional=lang==="fr"?"Services professionnels":lang==="en"?"Professional services":"Servicios profesionales";
 const explore=lang==="fr"?"Explorer":lang==="en"?"Explore":"Explorar";
 const cart=lang==="fr"?"Panier":lang==="en"?"Cart":"Carrito";
 const moreLabel=ui("menu");
 const has=(s:"restaurantes"|"tiendas"|"servicios")=>settings.sectors[s]&&businesses.some(b=>b.sector===s);
 const links=[{href:"/negocios",label:explore,show:true},{href:"/sector/restaurantes",label:t.restaurants,show:has("restaurantes")},{href:"/tiendas",label:t.shops,show:has("tiendas")},{href:"/sector/servicios",label:professional,show:has("servicios")}];
 return <><TopHeader/><header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
 <Container className="grid grid-cols-[1fr_auto] items-center gap-x-4 lg:flex lg:min-h-16 lg:gap-6">
  <Link href="/" className="flex shrink-0 items-center gap-2 py-3 font-display text-xl font-bold tracking-tight sm:text-2xl"><img src="/mis-labores-mark.svg" alt="" className="size-9 sm:size-10"/><span>Mis Labores</span></Link>
  <nav aria-label="Navegación principal" className="hidden min-w-0 flex-1 items-center gap-1 lg:flex">
   {links.filter(l=>l.show).map(l=><Link key={l.href} href={l.href} aria-current={pathname===l.href||pathname.startsWith(l.href+"/")?"page":undefined} className={`shrink-0 border-b-2 px-2 py-3 text-sm font-medium lg:px-3 ${pathname===l.href||pathname.startsWith(l.href+"/")?"border-foreground text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`}>{l.label}</Link>)}
   <button onClick={()=>more.current?.showModal()} className="shrink-0 px-3 py-3 text-sm font-medium text-muted-foreground hover:text-foreground">{moreLabel} ···</button>
  </nav>
  <div className="flex items-center gap-2 lg:gap-3">
   <label className="flex items-center gap-1"><Globe className="hidden size-4 sm:block"/><select aria-label={t.language} value={lang} onChange={e=>setLang(e.target.value)} className="bg-background text-xs font-semibold">{LANGUAGES.map(l=><option key={l.code} value={l.code}>{l.code.toUpperCase()}</option>)}</select></label>
   <label className="flex items-center gap-1"><Coins className="hidden size-4 sm:block"/><select aria-label={t.currency} value={currency} onChange={e=>setCurrency(e.target.value)} className="bg-background text-xs font-semibold">{CURRENCIES.map(c=><option key={c.code} value={c.code}>{c.code}</option>)}</select></label>
   <Link href="/carrito" aria-label={cart+(count?" ("+count+")":"")} title={cart} className="relative rounded-lg p-2 hover:bg-muted"><ShoppingCart className="size-5"/>{count>0&&<span className="absolute -right-1 -top-1 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">{count}</span>}</Link>
   <button onClick={()=>more.current?.showModal()} aria-label={moreLabel} className="rounded-lg p-2 hover:bg-muted lg:hidden"><Menu className="size-5"/></button>
  </div>
 </Container></header>
 <dialog ref={more} className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-80 max-w-[90vw] overflow-y-auto border-l bg-background p-5 text-foreground backdrop:bg-black/40">
 <div className="flex items-center justify-between"><h2 className="text-xl font-bold">{moreLabel}</h2><button onClick={()=>more.current?.close()} aria-label={t.close} className="px-2 text-xl">×</button></div>
 <div className="mt-6 flex flex-col divide-y">{[...links.filter(l=>l.show),{href:"/carrito",label:cart},{href:"/blog",label:"Blog"},{href:"/mapa",label:t.map},{href:"/para-negocios",label:t.register}].map(l=><Link key={l.href} href={l.href} onClick={()=>more.current?.close()} className="py-4 font-medium">{l.label}</Link>)}</div>
 <SidebarPreferences onNavigate={()=>more.current?.close()}/>
 </dialog></>
}
