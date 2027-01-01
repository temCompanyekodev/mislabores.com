"use client";
import Link from "next/link";
import { Globe, Coins, ShoppingCart } from "lucide-react";
import { useApp } from "@/context/app-context";
import { useCart } from "@/store/use-cart";
import { LANGUAGES, CURRENCIES } from "@/data/db";
import { getMarketLabels } from "@/lib/market-labels";
import { SocialContact } from "./social-contact";
export function SidebarPreferences({onNavigate}:{onNavigate:()=>void}){
 const {lang,setLang,currency,setCurrency}=useApp();const t=getMarketLabels(lang);
 const count=useCart(s=>s.items.reduce((n,i)=>n+i.quantity,0));
 return <div className="mt-5 space-y-5 border-t pt-5">
 <Link href="/carrito" onClick={onNavigate} className="flex items-center gap-3 font-semibold"><ShoppingCart size={19}/>{lang==="en"?"Cart":lang==="fr"?"Panier":"Carrito"} {count>0&&<span className="rounded-full bg-primary px-2 text-xs text-primary-foreground">{count}</span>}</Link>
 <label className="flex items-center gap-2 text-sm"><Globe size={17}/><span className="flex-1">{t.language}</span><select value={lang} onChange={e=>setLang(e.target.value)} className="rounded-lg border bg-background px-2 py-2">{LANGUAGES.map(l=><option key={l.code} value={l.code}>{l.label}</option>)}</select></label>
 <label className="flex items-center gap-2 text-sm"><Coins size={17}/><span className="flex-1">{t.currency}</span><select value={currency} onChange={e=>setCurrency(e.target.value)} className="rounded-lg border bg-background px-2 py-2">{CURRENCIES.map(c=><option key={c.code} value={c.code}>{c.code}</option>)}</select></label>
 <div className="border-t pt-4 text-sm"><SocialContact/></div>
 </div>
}
