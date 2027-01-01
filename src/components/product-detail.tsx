"use client";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Plus, Minus, ShoppingBag, Share2 } from "lucide-react";
import { useData } from "@/context/data-context";
import { useApp } from "@/context/app-context";
import { useCart } from "@/store/use-cart";
import { productImage, productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
import { localizedUrl, localeOf } from "@/lib/seo";
import { shareProductMessage, whatsappLink } from "@/lib/whatsapp-messages";
import { Container } from "@/components/layout/container";
export function ProductDetail({slug,id}:{slug:string;id:string}){
 const ui=useTranslations("MarketUI");
 const {businesses}=useData();const {currency,lang}=useApp();
 const shop=businesses.find(b=>b.slug===slug&&b.sector==="tiendas");
 const item=shop?.catalog.find(i=>i.id===id&&i.type==="product"&&i.active!==false);
 const [size,setSize]=useState("");const [color,setColor]=useState("");
 const [photo,setPhoto]=useState(0);const [qty,setQty]=useState(1);const [added,setAdded]=useState(false);
 const {addItem}=useCart();
 if(!shop||!item)return <Container className="py-12"><p>{ui("unavailable")}</p><Link href="/tiendas" className="underline">{ui("backStore")}</Link></Container>;
 const images=Array.from(new Set([productImage(item,shop,shop.catalog.indexOf(item)),...(item.images||[])]));
 const price=formatAmount(productPrice(item,currency),currency);
 function add(){
  if(!shop||!item)return;
  const selections=[size,color].filter(Boolean);
  const variant=selections.length?{...item,id:item.id+"::"+JSON.stringify(selections),name:item.name+" · "+selections.join(" / ")}:item;
  if(!addItem(variant,shop))return;
  for(let n=1;n<qty;n++)addItem(variant,shop);
  setAdded(true);
 }
 async function share(){if(navigator.share){try{await navigator.share({title:item!.name,url:window.location.href});return}catch{}}if(navigator.clipboard)await navigator.clipboard.writeText(window.location.href)}
 return <Container className="py-8 sm:py-12">
 <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Link href="/tiendas">Tiendas</Link><span>›</span><Link href={"/tiendas/"+slug}>{shop.name}</Link><span>›</span><span>{item.name}</span></nav>
 <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
  <div><img src={images[photo]||images[0]} alt={item.name} className="aspect-square w-full rounded-2xl bg-muted object-cover"/>
  {images.length>1 && <div className="mt-3 flex gap-3">{images.map((src,i)=><button key={src} onClick={()=>setPhoto(i)} className={`rounded-lg border-2 p-1 ${photo===i?"border-foreground":"border-transparent"}`}><img src={src} alt={"Foto "+(i+1)} className="size-16 rounded object-cover"/></button>)}</div>}</div>
  <div className="flex flex-col items-start gap-4"><Link href={"/tiendas/"+slug} className="inline-flex items-center gap-2 text-sm underline"><ArrowLeft size={15}/>{shop.name}</Link>
   <p className="text-sm text-muted-foreground">{item.category||shop.category}</p><h1 className="font-display text-4xl font-bold">{item.name}</h1>
   <p className="text-3xl font-bold">{price}</p><p className="leading-relaxed text-muted-foreground">{item.description}</p>
   {(["sizes","colors"] as const).map(key=>{const values=item.options?.[key]||[];const value=key==="sizes"?size:color;return values.length>0&&<fieldset key={key}><legend className="mb-2 text-sm font-semibold">{key==="sizes"?ui("size"):ui("color")}{value?" · "+value:""}</legend><div className="flex flex-wrap gap-2">{values.map(v=><button type="button" key={v} aria-pressed={value===v} onClick={()=>{if(key==="sizes")setSize(v);else setColor(v);setAdded(false)}} className={`rounded-lg border px-4 py-2 text-sm ${value===v?"border-foreground bg-foreground text-background":"bg-background"}`}>{v}</button>)}</div></fieldset>})}
   <div className="flex items-center gap-3"><button onClick={()=>setQty(n=>Math.max(1,n-1))} aria-label="Reducir cantidad" className="rounded-lg border p-2"><Minus size={16}/></button><span>{qty}</span><button onClick={()=>setQty(n=>Math.min(99,n+1))} aria-label="Aumentar cantidad" className="rounded-lg border p-2"><Plus size={16}/></button></div>
   <button onClick={add} disabled={!!((item.options?.sizes?.length&&!size)||(item.options?.colors?.length&&!color))} className="disabled:opacity-50 flex w-full items-center justify-center gap-2 rounded-xl bg-primary p-3 font-semibold text-primary-foreground"><ShoppingBag size={18}/> {ui("add")}</button>
   {added && <Link href="/carrito" className="text-sm font-semibold underline">{ui("added")} · {ui("viewCart")}</Link>}
   <a href={whatsappLink(shareProductMessage(item.name,localizedUrl("/tiendas/"+slug+"/productos/"+id,localeOf(lang)),lang),"")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm underline"><MessageCircle size={16}/> {ui("shareWa")}</a>
   <button onClick={share} className="flex items-center gap-2 text-sm underline"><Share2 size={16}/> {ui("share")}</button>
  </div>
 </div>
 <section className="mt-10"><h2 className="mb-4 text-2xl font-bold">{ui("moreProducts")} {shop.name}</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{shop.catalog.filter(i=>i.type==="product"&&i.id!==id&&i.active!==false).slice(0,4).map(i=><Link key={i.id} href={`/tiendas/${slug}/productos/${i.id}`} className="rounded-xl border p-4 font-medium">{i.name}</Link>)}</div></section>
 </Container>
}
