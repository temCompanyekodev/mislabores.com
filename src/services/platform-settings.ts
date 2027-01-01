"use client";
import { useSyncExternalStore } from "react";
import type { SectorSlug } from "@/lib/types";
type Settings={sectors:Record<SectorSlug,boolean>};
const initial:Settings={sectors:{restaurantes:true,tiendas:true,servicios:true}};
const key="mis-labores-platform-v1", event="mis-labores-platform-change";
let cached:Settings|undefined;
function get(){if(!cached){try{cached=JSON.parse(localStorage.getItem(key)||"null")||initial}catch{cached=initial}}return cached!}
function subscribe(fn:()=>void){const sync=()=>{cached=undefined;fn()};window.addEventListener(event,sync);window.addEventListener("storage",sync);return()=>{window.removeEventListener(event,sync);window.removeEventListener("storage",sync)}}
export function usePlatformSettings(){return useSyncExternalStore(subscribe,get,()=>initial)}
export function setSectorEnabled(sector:SectorSlug,enabled:boolean){
 const s=get();localStorage.setItem(key,JSON.stringify({...s,sectors:{...s.sectors,[sector]:enabled}}));window.dispatchEvent(new Event(event));
}
