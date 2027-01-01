"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Megaphone, X } from "lucide-react";
import { useApp } from "@/context/app-context";
import { getMarketLabels, marketLanguage } from "@/lib/market-labels";
import { SocialContact } from "./social-contact";
import { Container } from "./container";
export type Announcement = { enabled:boolean; end:string; href:string; text:{es:string;en:string;fr:string} };
const key="mis-labores-announcement-v1",dismissKey="mis-labores-announcement-dismissed",event="mis-labores-announcement-change";
const initial:Announcement={enabled:true,end:"",href:"/para-negocios",text:{es:"¿Tienes un negocio? Regístralo por 2.000 FCFA al mes",en:"Own a business? Register for 2,000 FCFA per month",fr:"Inscrivez votre activité pour 2 000 FCFA par mois"}};
let cached:Announcement|undefined;
function get(){if(!cached){try{cached=JSON.parse(localStorage.getItem(key)||"null")||initial}catch{cached=initial}}return cached!}
function subscribe(fn:()=>void){const sync=()=>{cached=undefined;fn()};window.addEventListener(event,sync);window.addEventListener("storage",sync);return()=>{window.removeEventListener(event,sync);window.removeEventListener("storage",sync)}}
export function useAnnouncement(){return useSyncExternalStore(subscribe,get,()=>initial)}
export function saveAnnouncement(a:Announcement){localStorage.setItem(key,JSON.stringify(a));localStorage.removeItem(dismissKey);window.dispatchEvent(new Event(event))}
function subscribeDismiss(fn:()=>void){window.addEventListener(event,fn);return()=>window.removeEventListener(event,fn)}
function dismissed(){return localStorage.getItem(dismissKey)===JSON.stringify(get())}
export function TopHeader(){
 const {lang}=useApp();const a=useAnnouncement();const closed=useSyncExternalStore(subscribeDismiss,dismissed,()=>false);
 const t=getMarketLabels(lang);const show=a.enabled&&!closed&&(!a.end||a.end>=new Date().toISOString().slice(0,10));
 const href=a.href.startsWith("/")&&!a.href.startsWith("//")?a.href:"/para-negocios";
 return <div className="bg-zinc-950 text-zinc-100">
 <Container className="flex flex-col items-center justify-center gap-2 py-2 text-center text-xs md:flex-row md:justify-between md:gap-4">
 {show && <div className="flex items-center justify-center gap-2"><Megaphone className="size-4 shrink-0 text-amber-300"/><Link href={href} className="font-medium hover:underline">{a.text[marketLanguage(lang)]}</Link><button aria-label={t.close} onClick={()=>{localStorage.setItem(dismissKey,JSON.stringify(a));window.dispatchEvent(new Event(event))}}><X className="size-4"/></button></div>}
 <SocialContact compact/>
</Container></div>
}
