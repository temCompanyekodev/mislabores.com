"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Star, MapPin, LayoutGrid, List, FileText, Download, Printer, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useData } from "@/context/data-context";
import { useApp } from "@/context/app-context";
import { useCart } from "@/store/use-cart";
import { productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
import { prepareMenuDocument, downloadMenu, printMenu } from "@/lib/menu-document";
import { Container } from "@/components/layout/container";
const labels={
 es:{back:"Volver al restaurante",menu:"Carta digital",heading:"Carta del restaurante",all:"Todas",grid:"Imágenes",list:"Lista",paper:"Vista de papel",download:"Descargar carta",print:"Imprimir carta",add:"Agregar al pedido",cart:"Ver carrito",views:"Vista de la carta",empty:"No hay platos disponibles.",paperHint:"Para guardar en PDF, elige Guardar como PDF en la ventana de impresión."},
 en:{back:"Back to restaurant",menu:"Digital menu",heading:"Restaurant menu",all:"All",grid:"Images",list:"List",paper:"Paper view",download:"Download menu",print:"Print menu",add:"Add to order",cart:"View cart",views:"Menu view",empty:"No dishes available.",paperHint:"To save a PDF, select Save as PDF in the print dialog."},
 fr:{back:"Retour au restaurant",menu:"Carte numérique",heading:"Carte du restaurant",all:"Toutes",grid:"Images",list:"Liste",paper:"Vue papier",download:"Télécharger la carte",print:"Imprimer la carte",add:"Ajouter à la commande",cart:"Voir le panier",views:"Affichage de la carte",empty:"Aucun plat disponible.",paperHint:"Pour enregistrer un PDF, choisissez Enregistrer au format PDF dans la fenêtre d’impression."}
};
export function RestaurantCatalog({slug}:{slug:string}){
 const {businesses}=useData();const {currency,lang}=useApp();const t=labels[lang==="fr"?"fr":lang==="en"?"en":"es"];
 const business=businesses.find(b=>b.slug===slug&&b.sector==="restaurantes");
 const [preparing,setPreparing]=useState(false);
 const {addItem}=useCart();const [category,setCategory]=useState("");const [view,setView]=useState<"grid"|"list"|"paper">("grid");const [added,setAdded]=useState(false);
 if(!business)return null;
 const dishes=business.catalog.filter(i=>i.type==="dish"&&i.active!==false);
 const cats=Array.from(new Set(dishes.map(i=>i.category||t.menu)));
 const filtered=dishes.filter(i=>!category||(i.category||t.menu)===category);
 
 async function exportMenu(mode:"download"|"print"){
  if(!business||preparing)return;
  setPreparing(true);
  try{const html=await prepareMenuDocument(business,dishes,currency,lang);
   if(mode==="download")downloadMenu(html,slug);else printMenu(html);
  }finally{setPreparing(false)}
 }
 return <main className="pb-16"><section className="border-b bg-muted/25"><Container className="py-6">
 <Link href={"/negocios/"+slug} className="inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft size={16}/>{t.back}</Link>
 <div className="mt-4 grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2"><div className="flex flex-col justify-center p-6 md:p-10"><p className="text-xs uppercase tracking-widest text-muted-foreground">{t.menu}</p><h1 className="mt-2 font-display text-4xl font-bold">{business.name}</h1><p className="mt-3 text-muted-foreground">{business.description}</p><p className="mt-4 flex items-center gap-2 text-sm"><MapPin size={16}/>{business.city} · {business.address}</p><p className="mt-2 flex items-center gap-2 text-sm"><Star size={16}/>{business.rating||"—"}</p></div>
 <img src={business.cover} alt={business.name} className="h-52 w-full object-cover md:h-full md:min-h-56"/></div>
 </Container></section><Container className="py-7">
 <h2 className="font-display text-3xl font-bold">{t.heading}</h2>
 <div className="my-5 flex flex-wrap items-center justify-between gap-3">
  <div role="group" aria-label={t.views} className="flex flex-wrap gap-1 rounded-xl border bg-muted/30 p-1">
   {([{key:"grid",label:t.grid,Icon:LayoutGrid},{key:"list",label:t.list,Icon:List},{key:"paper",label:t.paper,Icon:FileText}] as const).map(({key,label,Icon})=><button key={key} aria-pressed={view===key} onClick={()=>setView(key)} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${view===key?"bg-background font-semibold shadow-sm":"text-muted-foreground"}`}><Icon size={16}/>{label}</button>)}
  </div>
  <div className="flex flex-wrap gap-2">
   <button disabled={preparing} onClick={()=>void exportMenu("download")} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"><Download size={16}/>{t.download}</button>
   <button disabled={preparing} onClick={()=>void exportMenu("print")} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"><Printer size={16}/>{t.print}</button>
  </div>
 </div>
 <p className="text-xs text-muted-foreground">{t.paperHint}</p>
 {view!=="paper"&&<div className="my-5 flex flex-wrap gap-2">{["",...cats].map(c=><button key={c} onClick={()=>setCategory(c)} className={`rounded-full border px-4 py-2 text-sm ${category===c?"bg-primary text-primary-foreground":""}`}>{c||t.all}</button>)}</div>}
 {view==="paper" ? <div className="mx-auto mt-6 max-w-3xl border bg-white p-6 text-zinc-900 shadow-md sm:p-10">
  <h2 className="font-serif text-3xl font-bold">{business.name}</h2><p className="mt-1 text-sm">{business.address} · {business.city}</p>
  {cats.map(c=><section key={c} className="mt-6"><h3 className="border-b-2 border-zinc-800 pb-2 font-serif text-xl font-bold">{c}</h3>
   {dishes.filter(i=>(i.category||t.menu)===c).map(i=><div key={i.id} className="flex gap-3 border-b border-zinc-200 py-3">{(i.image||i.images?.[0])&&<img src={i.image||i.images?.[0]} alt="" className="size-16 shrink-0 rounded-md object-cover"/>}<div className="min-w-0 flex-1"><div className="flex justify-between gap-4"><strong>{i.name}</strong><span>{formatAmount(productPrice(i,currency),currency)}</span></div><p className="mt-1 text-sm text-zinc-600">{i.description}</p></div></div>)}
  </section>)}
 </div> : <div className={view==="grid"?"grid gap-4 sm:grid-cols-2 xl:grid-cols-3":"divide-y rounded-xl border"}>
 {filtered.map(i=><article key={i.id} className={view==="grid"?"overflow-hidden rounded-2xl border bg-card":"flex flex-col gap-4 p-4 sm:flex-row sm:items-center"}>
 <img src={i.image||business.cover} alt={i.name} className={view==="grid"?"aspect-[16/9] w-full object-cover":"h-24 w-full rounded-lg object-cover sm:w-32"}/>
 <div className={view==="grid"?"p-4":"flex-1"}><h3 className="text-xl font-bold">{i.name}</h3><p className="mt-2 text-sm text-muted-foreground">{i.description}</p>
 <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className="font-bold">{formatAmount(productPrice(i,currency),currency)}</span>
 <button onClick={()=>{if(addItem(i,business))setAdded(true)}} className="flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground"><Plus size={16}/>{t.add}</button></div></div>
 </article>)}</div>}
 {!dishes.length&&<p className="py-8 text-muted-foreground">{t.empty}</p>}
 {added&&<Link href="/carrito" className="mt-6 inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-semibold"><ShoppingCart size={17}/>{t.cart}</Link>}
 </Container></main>
}
