"use client";
import { useState } from "react";
import { usePlatformSettings, setSectorEnabled } from "@/services/platform-settings";
import { useAnnouncement, saveAnnouncement } from "@/components/layout/top-header";
import type { SectorSlug } from "@/lib/types";
export function PlatformSettings(){
 const settings=usePlatformSettings();const announcement=useAnnouncement();
 const [saved,setSaved]=useState(false);
 return <div className="mt-8 grid gap-6 lg:grid-cols-2">
 <section className="rounded-2xl border bg-card p-6"><h2 className="text-xl font-bold">Sectores del menú</h2>
 <p className="mt-2 text-sm text-muted-foreground">Los sectores desactivados se ocultan de la navegación pública.</p>
 <div className="mt-4 space-y-3">{(["restaurantes","tiendas","servicios"] as SectorSlug[]).map(s=><label key={s} className="flex items-center justify-between border-b pb-3 capitalize">{s}<input type="checkbox" checked={settings.sectors[s]} onChange={e=>setSectorEnabled(s,e.target.checked)}/></label>)}</div>
 </section>
 <section className="rounded-2xl border bg-card p-6"><h2 className="text-xl font-bold">Barra de anuncios</h2>
 <form key={JSON.stringify(announcement)} className="mt-4 space-y-3" onSubmit={e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);
 saveAnnouncement({enabled:f.get("enabled")==="on",end:String(f.get("end")||""),href:String(f.get("href")||"/para-negocios"),text:{es:String(f.get("es")),en:String(f.get("en")),fr:String(f.get("fr"))}});setSaved(true);
 }}>
 <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="enabled" defaultChecked={announcement.enabled}/>Anuncio activo</label>
 {(["es","en","fr"] as const).map(l=><label key={l} className="block text-sm">Texto {l.toUpperCase()}<input required name={l} defaultValue={announcement.text[l]} className="mt-1 w-full rounded-lg border bg-background p-2"/></label>)}
 <label className="block text-sm">Enlace interno<input required pattern="/[^/].*" name="href" defaultValue={announcement.href} className="mt-1 w-full rounded-lg border bg-background p-2"/></label>
 <label className="block text-sm">Fecha de fin (opcional)<input type="date" name="end" defaultValue={announcement.end} className="mt-1 w-full rounded-lg border bg-background p-2"/></label>
 <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Guardar anuncio</button>{saved && <p role="status" className="text-sm">Anuncio guardado.</p>}
 </form></section></div>
}
