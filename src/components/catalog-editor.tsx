"use client";
import { useState } from "react";
import type { Business, CatalogItem } from "@/lib/types";
import { updateClients } from "@/services/client-repository";
import { formatAmount } from "@/lib/format";
export function CatalogEditor({business}:{business:Business}){
 const [editing,setEditing]=useState<string|null>(null);
 const [notice,setNotice]=useState("");
 const item=business.catalog.find(i=>i.id===editing);
 const kind=business.sector==="tiendas"?"product":business.sector==="restaurantes"?"dish":"service";
 const update=(fn:(items:CatalogItem[])=>CatalogItem[])=>updateClients(cs=>cs.map(c=>c.business.slug===business.slug?Object.assign({},c,{["business"]:{...c.business,catalog:fn(c.business.catalog)}}):c));
 function save(f:FormData){
  const price=Number(f.get("price"));if(!Number.isFinite(price)||price<=0)return;
  const images=[String(f.get("image1")||""),String(f.get("image2")||"")].filter(Boolean);
  const split=(v:FormDataEntryValue|null)=>Array.from(new Set(String(v||"").split(",").map(x=>x.trim()).filter(Boolean)));
  const next:CatalogItem={options:kind==="product"?{sizes:split(f.get("sizes")),colors:split(f.get("colors"))}:undefined,id:item?.id ?? crypto.randomUUID(),type:kind,name:String(f.get("name")).trim(),description:String(f.get("description")),category:String(f.get("category")),price,currency:"XAF",images,image:images[0],active:f.get("active")==="on",duration:kind==="service"?Number(f.get("duration")||30):undefined};
  if(!next.name)return;
  if(editing==="new" && kind==="product" && business.catalog.length>=30)return;
  update(list=>editing==="new"?[...list,next]:list.map(i=>i.id===editing?next:i));
  setEditing(null);setNotice("Catálogo guardado.");
 }
 return <section className="mt-6 rounded-2xl border bg-card p-6"><h2 className="text-xl font-bold">Catálogo del cliente</h2>
 <div className="mt-4 divide-y">{business.catalog.map(i=><div key={i.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><p className="font-semibold">{i.name}</p><p className="text-sm text-muted-foreground">{formatAmount(i.prices?.XAF ?? i.price ?? 0,"XAF")} · {i.active===false?"Inactivo":"Activo"}</p></div>
 <button onClick={()=>setEditing(i.id)} className="rounded-lg border px-3 py-2 text-sm">Editar</button></div>)}</div>
 {!editing && (kind!=="product" || business.catalog.length<30) && <button onClick={()=>setEditing("new")} className="mt-4 rounded-lg bg-primary px-4 py-2 text-primary-foreground">Añadir al catálogo</button>}
 {editing && <form key={editing} className="mt-5 grid gap-3 rounded-xl border p-4 sm:grid-cols-2" onSubmit={e=>{e.preventDefault();save(new FormData(e.currentTarget))}}>
 <label className="text-sm">Nombre<input required name="name" defaultValue={item?.name} className="mt-1 w-full rounded border bg-background p-2"/></label>
 <label className="text-sm">Precio FCFA<input required min="1" type="number" name="price" defaultValue={item?.prices?.XAF ?? item?.price} className="mt-1 w-full rounded border bg-background p-2"/></label>
 <label className="text-sm">Categoría<input name="category" defaultValue={item?.category} className="mt-1 w-full rounded border bg-background p-2"/></label>
 {kind==="service" && <label className="text-sm">Duración en minutos<input required min="1" type="number" name="duration" defaultValue={item?.duration ?? 30} className="mt-1 w-full rounded border bg-background p-2"/></label>}
 <label className="text-sm">Primera foto (URL)<input type="url" name="image1" defaultValue={item?.images?.[0] ?? item?.image} className="mt-1 w-full rounded border bg-background p-2"/></label>
 <label className="text-sm">Segunda foto (URL)<input type="url" name="image2" defaultValue={item?.images?.[1]} className="mt-1 w-full rounded border bg-background p-2"/></label>
 {kind==="product" && <><label className="text-sm">Tallas separadas por comas<input name="sizes" placeholder="S, M, L, XL" defaultValue={item?.options?.sizes?.join(", ")} className="mt-1 w-full rounded border bg-background p-2"/></label><label className="text-sm">Colores separados por comas<input name="colors" placeholder="Negro, Blanco" defaultValue={item?.options?.colors?.join(", ")} className="mt-1 w-full rounded border bg-background p-2"/></label></>}
 <label className="text-sm sm:col-span-2">Descripción<textarea name="description" defaultValue={item?.description} className="mt-1 w-full rounded border bg-background p-2"/></label>
 <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={item?.active!==false}/>Activo / disponible</label>
 <div className="flex gap-2"><button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Guardar</button><button type="button" onClick={()=>setEditing(null)} className="rounded-lg border px-4 py-2">Cancelar</button></div>
 </form>}
 {notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section>
}
