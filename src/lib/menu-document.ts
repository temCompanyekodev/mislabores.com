import type { Business, CatalogItem } from "@/lib/types";
import { productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
import { localeOf } from "@/lib/seo";

const escapeHtml=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]||c));
const labels={es:{title:"Carta del restaurante",menu:"Carta"},fr:{title:"Carte du restaurant",menu:"Carte"},en:{title:"Restaurant menu",menu:"Menu"}};

export function menuDocument(business:Business,items:CatalogItem[],currency:string,language:string,images:Record<string,string>={}){
 const lang=localeOf(language), t=labels[lang];
 const groups=Array.from(new Set(items.map(i=>i.category||t.menu)));
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(business.name)} · ${t.menu}</title>
 <style>
 *{box-sizing:border-box}body{margin:0;background:#f3f1ea;color:#222a25;font-family:Arial,sans-serif;line-height:1.45}
 main{max-width:880px;margin:24px auto;background:#fffdf8;padding:36px 42px;border:1px solid #dcd9ce}
 header{border-top:5px solid #315a46;border-bottom:1px solid #a9b5a9;padding:20px 0 22px}
 .eyebrow{font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#315a46}
 h1,h2{font-family:Georgia,serif}h1{font-size:clamp(30px,5vw,46px);line-height:1.12;margin:8px 0}header p{margin:7px 0 0;color:#4e5b50;font-size:14px}
 section{margin-top:25px}h2{font-size:25px;color:#315a46;margin:0 0 10px;border-bottom:2px solid #a9b5a9;padding-bottom:7px;break-after:avoid}
 article{display:flex;align-items:flex-start;gap:13px;padding:12px 0;border-bottom:1px solid #deded4;break-inside:avoid;page-break-inside:avoid}
 img{width:72px;height:60px;object-fit:cover;border-radius:5px;flex:none}.dish{flex:1;min-width:0}.line{display:flex;justify-content:space-between;align-items:baseline;gap:16px}
 .name{font-family:Georgia,serif;font-size:18px;font-weight:bold}.price{white-space:nowrap;font-weight:bold;color:#315a46;font-size:15px}
 .description{margin:4px 0 0;color:#50564f;font-size:13px}
 @page{size:A4;margin:15mm} @media print{body,main{background:white}main{border:0;margin:0;padding:0;max-width:none}header{padding-top:12px}section{margin-top:18px}article{padding:8px 0}.price,h2,.eyebrow{color:#263d30}}
 @media screen and (max-width:540px){main{margin:0;padding:20px;border:0}.line{gap:8px}img{width:54px;height:50px}}
 </style></head><body><main><header><div class="eyebrow">${t.title}</div><h1>${escapeHtml(business.name)}</h1><p>${escapeHtml([business.address,business.city].filter(Boolean).join(" · "))}</p></header>
 ${groups.map(g=>`<section><h2>${escapeHtml(g)}</h2>${items.filter(i=>(i.category||t.menu)===g).map(i=>`<article>${images[i.id]?`<img src="${escapeHtml(images[i.id])}" alt="">`:""}<div class="dish"><div class="line"><span class="name">${escapeHtml(i.name)}</span><span class="price">${escapeHtml(formatAmount(productPrice(i,currency),currency))}</span></div>${i.description?`<p class="description">${escapeHtml(i.description)}</p>`:""}</div></article>`).join("")}</section>`).join("")}
 </main></body></html>`;
}

// Embed available photos so the downloaded menu can also be opened offline.
export async function prepareMenuDocument(business:Business,items:CatalogItem[],currency:string,language:string){
 const images:Record<string,string>={};
 await Promise.all(items.map(async item=>{
  const source=item.image||item.images?.[0];if(!source)return;
  try{
   const url=new URL(source,window.location.href);
   if(!["http:","https:"].includes(url.protocol))return;
   const response=await fetch(url.href,{signal:AbortSignal.timeout(5000)});
   if(!response.ok)return;
   const blob=await response.blob();if(!blob.type.startsWith("image/")||blob.size>5_000_000)return;
   const data=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob)});
   images[item.id]=data;
  }catch{/* Unavailable photos are omitted from the document. */}
 }));
 return menuDocument(business,items,currency,language,images);
}
export function downloadMenu(html:string,slug:string){
 const url=URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download=slug+"-menu.html";a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function printMenu(html:string){
 const frame=document.createElement("iframe");
 frame.title="Print menu";frame.style.cssText="position:fixed;width:0;height:0;border:0;right:0;bottom:0";
 frame.onload=()=>{
  const win=frame.contentWindow;if(!win){frame.remove();return}
  win.addEventListener("afterprint",()=>frame.remove(),{once:true});
  win.focus();win.print();
  setTimeout(()=>frame.remove(),60000);
 };
 frame.srcdoc=html;document.body.appendChild(frame);
}
