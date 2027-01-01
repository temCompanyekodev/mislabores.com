"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, MapPin, UtensilsCrossed, ShoppingBag, Scissors, ArrowRight, BookOpen, Map } from "lucide-react";
import { Container } from "@/components/layout/container";
import { HomeDiscovery } from "@/components/home-discovery";
import { useApp } from "@/context/app-context";
import { usePlatformSettings } from "@/services/platform-settings";
import { CITIES } from "@/data/db";

const copy={
 es:{eyebrow:"Ecosistema local de Guinea Ecuatorial",title:"Descubre negocios, productos y servicios en Guinea Ecuatorial",intro:"Explora restaurantes, tiendas y profesionales de todo el país. Consulta sus catálogos y contacta directamente con cada negocio.",what:"¿Qué quieres encontrar?",where:"¿Dónde?",country:"Toda Guinea Ecuatorial",all:"Todos los negocios",restaurants:"Restaurantes",shops:"Tiendas",services:"Servicios profesionales",products:"Productos",search:"Buscar",sections:"Explora la plataforma",restaurantDesc:"Consulta cartas digitales, platos y precios.",shopDesc:"Descubre productos y explora los catálogos de las tiendas.",serviceDesc:"Encuentra profesionales y solicita una cita.",blog:"Blog",blogDesc:"Guías y novedades de los negocios locales.",map:"Mapa",mapDesc:"Localiza negocios en el mapa del país.",register:"Registra tu negocio",registerDesc:"Presenta tu negocio en Mis Labores."},
 en:{eyebrow:"Equatorial Guinea’s local ecosystem",title:"Discover businesses, products and services in Equatorial Guinea",intro:"Explore restaurants, stores and professionals across the country. Browse their catalogs and contact businesses directly.",what:"What are you looking for?",where:"Where?",country:"All of Equatorial Guinea",all:"All businesses",restaurants:"Restaurants",shops:"Stores",services:"Professional services",products:"Products",search:"Search",sections:"Explore the platform",restaurantDesc:"Browse digital menus, dishes and prices.",shopDesc:"Discover products and browse store catalogs.",serviceDesc:"Find professionals and request an appointment.",blog:"Blog",blogDesc:"Guides and news from local businesses.",map:"Map",mapDesc:"Locate businesses across the country.",register:"Register your business",registerDesc:"List your business on Mis Labores."},
 fr:{eyebrow:"Écosystème local de Guinée équatoriale",title:"Découvrez les commerces, produits et services de Guinée équatoriale",intro:"Explorez les restaurants, boutiques et professionnels de tout le pays. Consultez leurs catalogues et contactez directement les commerces.",what:"Que recherchez-vous ?",where:"Où ?",country:"Toute la Guinée équatoriale",all:"Tous les commerces",restaurants:"Restaurants",shops:"Boutiques",services:"Services professionnels",products:"Produits",search:"Rechercher",sections:"Explorer la plateforme",restaurantDesc:"Consultez les cartes numériques, les plats et les prix.",shopDesc:"Découvrez les produits et les catalogues des boutiques.",serviceDesc:"Trouvez des professionnels et demandez un rendez-vous.",blog:"Blog",blogDesc:"Guides et actualités des commerces locaux.",map:"Carte",mapDesc:"Localisez les commerces dans le pays.",register:"Inscrivez votre activité",registerDesc:"Présentez votre activité sur Mis Labores."}
};
export default function HomePage(){
 const router=useRouter();const {lang}=useApp();const t=copy[lang==="fr"?"fr":lang==="en"?"en":"es"];
 const settings=usePlatformSettings();const [type,setType]=useState("all");const [city,setCity]=useState("all");
 const sections=[
 {href:"/sector/restaurantes",label:t.restaurants,desc:t.restaurantDesc,icon:UtensilsCrossed,show:settings.sectors.restaurantes},
 {href:"/tiendas",label:t.shops,desc:t.shopDesc,icon:ShoppingBag,show:settings.sectors.tiendas},
 {href:"/sector/servicios",label:t.services,desc:t.serviceDesc,icon:Scissors,show:settings.sectors.servicios},
 {href:"/blog",label:t.blog,desc:t.blogDesc,icon:BookOpen,show:true},
 {href:"/mapa",label:t.map,desc:t.mapDesc,icon:Map,show:true}
 ];
 function search(e:React.FormEvent){
  e.preventDefault();const p=new URLSearchParams({lang});
  if(city!=="all")p.set("ciudad",city);
  if(type==="products"||type==="tiendas"){router.push("/tiendas?"+p.toString());return}
  if(type!=="all")p.set("sector",type);
  router.push("/negocios?"+p.toString());
 }
 return <main className="pb-16">
 <section className="border-b bg-gradient-to-br from-emerald-50 via-background to-amber-50 dark:from-background dark:to-background">
  <Container className="py-12 sm:py-16 lg:py-20">
   <div className="mx-auto max-w-4xl text-center">
    <p className="text-sm font-semibold tracking-wide text-emerald-800 dark:text-emerald-400">{t.eyebrow}</p>
    <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{t.title}</h1>
    <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{t.intro}</p>
    <form onSubmit={search} className="mx-auto mt-8 grid max-w-3xl gap-3 rounded-2xl border bg-card p-4 text-left shadow-lg sm:grid-cols-[1fr_1fr_auto] sm:items-end">
     <label className="text-sm font-semibold">{t.what}<select value={type} onChange={e=>setType(e.target.value)} className="mt-2 h-12 w-full rounded-xl border bg-background px-3 font-normal">
      <option value="all">{t.all}</option>
      {settings.sectors.restaurantes&&<option value="restaurantes">{t.restaurants}</option>}
      {settings.sectors.tiendas&&<><option value="tiendas">{t.shops}</option><option value="products">{t.products}</option></>}
      {settings.sectors.servicios&&<option value="servicios">{t.services}</option>}
     </select></label>
     <label className="text-sm font-semibold">{t.where}<select value={city} onChange={e=>setCity(e.target.value)} className="mt-2 h-12 w-full rounded-xl border bg-background px-3 font-normal">
      <option value="all">{t.country}</option>{CITIES.map(c=><option key={c.code} value={c.label}>{c.label}</option>)}
     </select></label>
     <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground"><Search size={18}/>{t.search}</button>
    </form>
   </div>
  </Container>
 </section>
 <Container className="py-10 sm:py-14">
  <h2 className="mb-5 font-display text-3xl font-bold">{t.sections}</h2>
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {sections.filter(s=>s.show).map(({href,label,desc,icon:Icon})=><Link key={href} href={href} className="group flex gap-4 rounded-2xl border bg-card p-5 transition hover:border-primary/40 hover:shadow-md">
   <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-muted"><Icon size={22}/></span>
   <div className="flex-1"><h3 className="text-lg font-bold">{label}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p></div><ArrowRight size={17} className="mt-1 shrink-0 text-muted-foreground"/>
  </Link>)}
  </div>
 </Container>
 <HomeDiscovery/>
 <Container className="py-10"><div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-zinc-950 p-7 text-white sm:p-10">
  <div><h2 className="font-display text-3xl font-bold">{t.register}</h2><p className="mt-2 text-zinc-300">{t.registerDesc}</p></div>
  <Link href="/para-negocios" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-zinc-950">{t.register}<ArrowRight size={17}/></Link>
 </div></Container>
 </main>
}
