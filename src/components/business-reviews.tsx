"use client";
import { useState } from "react";
import { Star } from "lucide-react";
import { useCommunity, updateCommunity } from "@/services/community-repository";
export function BusinessReviews({slug}:{slug:string}){
 const {reviews}=useCommunity();const published=reviews.filter(r=>r.business===slug && r.approved);
 const [stars,setStars]=useState(5);const [sent,setSent]=useState(false);
 const average=published.length ? published.reduce((s,r)=>s+r.stars,0)/published.length : null;
 return <section className="border-t pt-8">
 <h2 className="font-display text-2xl font-bold">Opiniones</h2>
 {average!==null ? <p className="mt-2 flex items-center gap-2 font-semibold"><Star className="size-5 fill-amber-400 text-amber-400"/>{average.toFixed(1)} / 5 · {published.length} opiniones</p> : <p className="mt-2 text-sm text-muted-foreground">Todavía no hay opiniones publicadas.</p>}
 <div className="mt-4 space-y-4">{published.map(r=><article key={r.id} className="rounded-xl border p-4"><p className="font-semibold">{r.author}</p><p className="text-amber-500">{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)}</p><p className="mt-2 text-sm">{r.comment}</p>{r.reply && <p className="mt-3 border-l-2 pl-3 text-sm"><strong>Respuesta del negocio</strong> · {r.reply}</p>}</article>)}</div>
 <form className="mt-6 space-y-3 rounded-xl border p-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateCommunity(c=>({...c,reviews:[{id:crypto.randomUUID(),business:slug,author:String(f.get("author")).trim(),stars,comment:String(f.get("comment")).trim(),date:new Date().toISOString(),approved:false},...c.reviews]}));e.currentTarget.reset();setSent(true)}}>
 <h3 className="font-semibold">Valorar este negocio</h3>
 <label className="block text-sm">Puntuación<select value={stars} onChange={e=>setStars(Number(e.target.value))} className="ml-2 rounded border bg-background p-2">{[1,2,3,4,5].map(n=><option key={n} value={n}>{n} / 5</option>)}</select></label>
 <input name="author" required maxLength={60} placeholder="Tu nombre" className="w-full rounded-lg border bg-background p-2"/>
 <textarea name="comment" required maxLength={300} placeholder="Tu comentario" className="w-full rounded-lg border bg-background p-2"/>
 <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Enviar para revisión</button>
 {sent && <p role="status" className="text-sm">Opinión enviada para revisión.</p>}
 </form></section>
}
