"use client";
import { useState } from "react";
import { useCommunity, updateCommunity } from "@/services/community-repository";
import { BUSINESSES } from "@/data/db";
export function CommunityAdmin(){
 const {reviews,articles}=useCommunity();const [notice,setNotice]=useState("");
 return <div className="mt-8 space-y-6">
 <section className="rounded-2xl border bg-card p-6"><h2 className="text-xl font-bold">Moderación de opiniones</h2>
 {reviews.length===0 && <p className="mt-3 text-sm text-muted-foreground">Sin opiniones recibidas.</p>}
 {reviews.map(r=><div key={r.id} className="mt-4 rounded-lg border p-3"><p className="font-semibold">{BUSINESSES.find(b=>b.slug===r.business)?.name} · {r.author} · {r.stars}/5</p><p className="text-sm">{r.comment}</p><p className="text-xs text-muted-foreground">{r.approved?"Publicada":"Pendiente"}</p>
 <form className="mt-2 flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateCommunity(c=>({...c,reviews:c.reviews.map(x=>x.id===r.id?{...x,reply:String(f.get("reply")),approved:true}:x)}))}}>
 <input name="reply" defaultValue={r.reply} placeholder="Respuesta del negocio" className="rounded border bg-background p-2 text-sm"/>
 <button className="rounded border px-3 py-2 text-sm">Publicar / guardar</button>
 <button type="button" onClick={()=>updateCommunity(c=>({...c,reviews:c.reviews.map(x=>x.id===r.id?{...x,approved:false}:x)}))} className="rounded border px-3 py-2 text-sm">Retirar</button></form></div>)}
 </section>
 <section className="rounded-2xl border bg-card p-6"><h2 className="text-xl font-bold">Publicaciones del blog</h2>
 <form className="mt-4 grid gap-3" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const title=String(f.get("title")).trim();const slug=title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");if(!slug || articles.some(a=>a.slug===slug)){setNotice("El título necesita una URL única.");return}
 updateCommunity(c=>({...c,articles:[{slug,title,excerpt:String(f.get("excerpt")),body:String(f.get("body")),image:String(f.get("image")),meta:String(f.get("meta")),sector:String(f.get("sector")) as "tiendas"|"servicios"|"restaurantes",business:String(f.get("business")),date:String(f.get("date")||new Date().toISOString().slice(0,10)),published:true},...c.articles]}));e.currentTarget.reset();setNotice("Artículo publicado en este navegador.")}}>
 <input required name="title" placeholder="Título" className="rounded border bg-background p-2"/>
 <input required name="excerpt" placeholder="Resumen" className="rounded border bg-background p-2"/>
 <textarea required name="body" rows={6} placeholder="Texto del artículo" className="rounded border bg-background p-2"/>
 <input required type="url" name="image" placeholder="URL de imagen" className="rounded border bg-background p-2"/>
 <input required name="meta" maxLength={160} placeholder="Descripción SEO" className="rounded border bg-background p-2"/>
 <select name="sector" className="rounded border bg-background p-2"><option value="tiendas">Tiendas</option><option value="restaurantes">Restaurantes</option><option value="servicios">Servicios</option></select>
 <select name="business" className="rounded border bg-background p-2"><option value="">Sin negocio asociado</option>{BUSINESSES.map(b=><option key={b.slug} value={b.slug}>{b.name}</option>)}</select>
 <input type="date" name="date" className="rounded border bg-background p-2"/>
 <button className="justify-self-start rounded-lg bg-primary px-4 py-2 text-primary-foreground">Publicar artículo</button>
 {notice && <p role="status" className="text-sm">{notice}</p>}</form>
 <div className="mt-5 divide-y">{articles.map(a=><div key={a.slug} className="flex items-center justify-between gap-3 py-3"><span className="text-sm">{a.title}</span><button className="text-sm underline" onClick={()=>updateCommunity(c=>({...c,articles:c.articles.map(x=>x.slug===a.slug?{...x,published:!x.published}:x)}))}>{a.published?"Ocultar":"Publicar"}</button></div>)}</div>
 </section></div>
}
