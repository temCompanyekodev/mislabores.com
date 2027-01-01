"use client";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, Clock, MapPin } from "lucide-react";
import { useData } from "@/context/data-context";
import { useApp } from "@/context/app-context";
import { BookingSheet } from "@/components/booking/booking-sheet";
import { Container } from "@/components/layout/container";
import { productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
const copy={
 es:{back:"Volver al negocio",title:"Servicios y reservas",book:"Solicitar cita",duration:"Duración",empty:"No hay servicios disponibles."},
 en:{back:"Back to business",title:"Services and bookings",book:"Request appointment",duration:"Duration",empty:"No services available."},
 fr:{back:"Retour au commerce",title:"Services et rendez-vous",book:"Demander un rendez-vous",duration:"Durée",empty:"Aucun service disponible."}
};
export function ServiceCatalog({slug}:{slug:string}){
 const {businesses}=useData();const {lang,currency}=useApp();const t=copy[lang==="fr"?"fr":lang==="en"?"en":"es"];
 const b=businesses.find(x=>x.slug===slug&&x.sector==="servicios");if(!b)return null;
 const services=b.catalog.filter(i=>i.type==="service"&&i.active!==false);
 return <Container className="py-8 sm:py-12">
 <Link href={"/negocios/"+slug} className="inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft size={16}/>{t.back}</Link>
 <div className="mt-5 grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2"><div className="flex flex-col justify-center p-6 md:p-9"><p className="text-sm text-muted-foreground">{t.title}</p><h1 className="mt-2 font-display text-4xl font-bold">{b.name}</h1><p className="mt-3 text-muted-foreground">{b.description}</p><p className="mt-4 flex items-center gap-2 text-sm"><MapPin size={16}/>{b.city} · {b.address}</p></div><img src={b.cover} alt={b.name} className="h-52 w-full object-cover md:h-full md:min-h-56"/></div>
 <h2 className="mb-5 mt-9 font-display text-3xl font-bold">{t.title}</h2>
 <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{services.map(i=><article key={i.id} className="overflow-hidden rounded-2xl border bg-card">
 <img src={i.image||b.cover} alt={i.name} className="aspect-[16/9] w-full object-cover"/>
 <div className="space-y-3 p-5"><h3 className="text-xl font-bold">{i.name}</h3><p className="text-sm text-muted-foreground">{i.description}</p>
 <p className="flex items-center gap-2 text-sm"><Clock size={16}/>{t.duration} · {i.duration??60} min</p>
 <p className="text-lg font-bold">{formatAmount(productPrice(i,currency),currency)}</p>
 <BookingSheet business={b} preselectedService={i} trigger={<button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary p-3 font-semibold text-primary-foreground"><CalendarCheck size={18}/>{t.book}</button>}/>
 </div></article>)}</div>{!services.length&&<p>{t.empty}</p>}
 </Container>
}
