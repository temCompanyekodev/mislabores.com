"use client";
import { CatalogEditor } from "@/components/catalog-editor";
import { useState } from "react";
import Link from "next/link";
import { Users, Wallet, CalendarClock, AlertCircle, Search, ArrowLeft, ExternalLink, Plus, Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { useClientDatabase, updateClients, clientStatus, registerPayment, dateOffset, type Client } from "@/services/client-repository";
import { formatAmount } from "@/lib/format";
const labels = { current: "Al día", soon: "Por vencer", overdue: "Vencido", paused: "Pausado" };
const tones = { current: "bg-green-500/10 text-green-700 dark:text-green-400", soon: "bg-amber-500/10 text-amber-700 dark:text-amber-400", overdue: "bg-red-500/10 text-red-700 dark:text-red-400", paused: "bg-muted text-muted-foreground" };
const money = (n: number) => formatAmount(n, "XAF");
export function ClientManagement({ slug }: { slug?: string }) {
  const db = useClientDatabase();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [amount, setAmount] = useState("");
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  if (!db) return <Container className="py-16">Cargando gestión…</Container>;
  const client = db.clients.find(c => c.business.slug === slug);
  function edit(fn: (c: Client) => Client) {
    updateClients(list => list.map(c => c.business.slug === slug ? fn(c) : c));
  }
  const badge = (c: Client) => { const s = clientStatus(c); return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[s]}`}>{labels[s]}</span> };
  if (slug) return <Container className="py-10">
    <Link href="/administracion" className="inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft size={16}/> Todos los clientes</Link>
    {!client ? <p className="py-10">Cliente no encontrado.</p> : <>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <div><p className="text-sm text-muted-foreground">Ficha del cliente</p><h1 className="font-display text-4xl font-bold">{client.business.name}</h1><p className="mt-2 text-muted-foreground">{client.business.sector} · {client.business.city}</p></div>
      <Link className="rounded-full border px-5 py-2 text-sm font-semibold" href={`/negocios/${slug}`}>Ver espacio público <ExternalLink className="ml-1 inline size-4"/></Link>
    </div>
    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border bg-card p-6"><h2 className="mb-4 text-xl font-bold">Suscripción y pagos</h2>
        {badge(client)}<p className="mt-4 text-sm">Próximo vencimiento · {client.nextDue}</p><p className="mt-1 font-semibold">{money(client.monthlyFee)} / mes</p>
        <form className="mt-5 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); const n = Number(amount || client.monthlyFee); if (n > 0) { registerPayment(slug, n); setAmount(""); setMessage("Pago registrado y vencimiento actualizado."); } }}>
          <input type="number" min="1" placeholder={String(client.monthlyFee)} value={amount} onChange={e => setAmount(e.target.value)} className="w-32 rounded-lg border bg-background px-3 py-2" aria-label="Importe del pago"/>
          <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Registrar pago mensual</button>
        </form>
        <label className="mt-5 flex items-center gap-2 text-sm"><input type="checkbox" checked={client.active} onChange={e => edit(c => ({...c, active:e.target.checked}))}/> Suscripción activa</label>
        <div className="mt-6 border-t pt-4"><h3 className="font-semibold">Historial</h3>{client.payments.length ? client.payments.map(p => <p key={p.id} className="mt-2 flex justify-between text-sm"><span>{p.date}</span><span>{money(p.amount)}</span></p>) : <p className="mt-2 text-sm text-muted-foreground">Sin pagos registrados.</p>}</div>
      </section>
      <section className="rounded-2xl border bg-card p-6"><h2 className="text-xl font-bold">Datos del negocio</h2>
        <form key={slug} className="mt-4 space-y-3" onSubmit={e => {e.preventDefault(); const f = new FormData(e.currentTarget); edit(c => ({...c, contact:String(f.get("contact")), monthlyFee:Number(f.get("fee")), nextDue:String(f.get("due")), business:{...c.business, description:String(f.get("description"))}})); setMessage("Datos guardados.");}}>
          <label className="block text-sm">Contacto interno<input name="contact" defaultValue={client.contact} className="mt-1 w-full rounded-lg border bg-background p-2"/></label>
          <label className="block text-sm">Cuota mensual (FCFA)<input required min="1" type="number" name="fee" defaultValue={client.monthlyFee} className="mt-1 w-full rounded-lg border bg-background p-2"/></label>
          <label className="block text-sm">Vencimiento<input required type="date" name="due" defaultValue={client.nextDue} className="mt-1 w-full rounded-lg border bg-background p-2"/></label>
          <label className="block text-sm">Descripción<textarea name="description" defaultValue={client.business.description} className="mt-1 w-full rounded-lg border bg-background p-2"/></label>
          <button className="rounded-lg border px-4 py-2 font-semibold">Guardar datos</button>
        </form>
      </section>
    </div>
    <CatalogEditor business={client.business}/>
    {message && <p role="status" className="mt-4 flex items-center gap-2 text-sm text-green-700"><Check size={16}/>{message}</p>}
    </>}
  </Container>;
  const rows = db.clients.filter(c => (filter === "all" || clientStatus(c) === filter) && (c.business.name + " " + c.business.city).toLowerCase().includes(query.toLowerCase()));
  const paid = db.clients.reduce((n,c) => n + c.payments.filter(p => p.date.slice(0,7) === dateOffset(0).slice(0,7)).reduce((a,p) => a+p.amount,0),0);
  return <Container className="py-10">
    <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-semibold text-muted-foreground">Mis Labores · Administración</p><h1 className="mt-1 font-display text-4xl font-bold tracking-tight">Gestión de clientes</h1><p className="mt-2 text-muted-foreground">Control de negocios, suscripciones y cobros.</p></div><span className="rounded-full border px-3 py-1 text-xs">Entorno de demostración</span></div>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[{label:"Clientes activos",value:String(db.clients.filter(c=>c.active).length),icon:Users},{label:"Cobrado este mes",value:money(paid),icon:Wallet},{label:"Por vencer en 7 días",value:String(db.clients.filter(c=>clientStatus(c)==="soon").length),icon:CalendarClock},{label:"Vencidos",value:String(db.clients.filter(c=>clientStatus(c)==="overdue").length),icon:AlertCircle}].map(({label,value,icon:Icon})=>
        <div key={label} className="rounded-2xl border bg-card p-5"><Icon className="mb-4 size-5 text-muted-foreground"/><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>)}
    </div>
    <section className="mt-8 rounded-2xl border bg-card p-5">
      <h2 className="text-xl font-bold">Todos los clientes</h2>
      <div className="my-4 flex flex-wrap gap-3"><label className="flex items-center gap-2 rounded-lg border px-3"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar negocio o ciudad" className="h-10 bg-transparent outline-none"/></label>
      <select value={filter} onChange={e=>setFilter(e.target.value)} className="rounded-lg border bg-background px-3" aria-label="Estado de suscripción"><option value="all">Todos los estados</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b text-muted-foreground"><tr>{["Negocio","Estado","Cuota","Vencimiento","Último pago",""].map((h,i)=><th key={i} className="whitespace-nowrap px-3 py-3 font-medium">{h}</th>)}</tr></thead>
      <tbody>{rows.map(c=><tr key={c.business.slug} className="border-b last:border-0"><td className="px-3 py-4"><p className="font-semibold">{c.business.name}</p><p className="text-xs text-muted-foreground">{c.business.city} · {c.business.sector}</p></td><td className="px-3">{badge(c)}</td><td className="whitespace-nowrap px-3">{money(c.monthlyFee)}</td><td className="px-3">{c.nextDue}</td><td className="px-3">{c.payments[0] ? money(c.payments[0].amount) : "—"}</td><td className="px-3"><Link className="font-semibold underline" href={`/administracion/${c.business.slug}`}>Abrir ficha</Link></td></tr>)}</tbody></table>
      {rows.length === 0 && <p className="py-8 text-center text-muted-foreground">No hay clientes con estos filtros.</p>}</div>
    </section>
    <p className="mt-4 text-xs text-muted-foreground">Los cambios se guardan en este navegador. Los pagos son registros manuales de prueba.</p>
  </Container>;
}
