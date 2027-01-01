"use client";
import { useSyncExternalStore } from "react";
import { ARTICLES, type Article } from "@/data/articles";
export type Review={id:string; business:string; author:string; stars:number; comment:string; date:string; approved:boolean; reply?:string};
type Community={reviews:Review[]; articles:Article[]};
const initial:Community={reviews:[],articles:ARTICLES};
const key="mis-labores-community-v1", event="mis-labores-community-change";
let cache:Community|undefined;
function get(){if(!cache){try{cache=JSON.parse(localStorage.getItem(key)||"null")||initial}catch{cache=initial}}return cache!}
function subscribe(fn:()=>void){const sync=()=>{cache=undefined;fn()};window.addEventListener(event,sync);window.addEventListener("storage",sync);return()=>{window.removeEventListener(event,sync);window.removeEventListener("storage",sync)}}
export function useCommunity(){return useSyncExternalStore(subscribe,get,()=>initial)}
export function updateCommunity(fn:(c:Community)=>Community){localStorage.setItem(key,JSON.stringify(fn(get())));window.dispatchEvent(new Event(event))}
