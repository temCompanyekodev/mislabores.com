import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { BUSINESSES } from "@/data/db";
import { resolveBusiness } from "@/lib/localize";
import { localeOf, pageMetadata } from "@/lib/seo";
import { ServiceCatalog } from "@/components/service-catalog";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const lang=localeOf(await getLocale());const raw=BUSINESSES.find(b=>b.slug===slug&&b.sector==="servicios");
 if(!raw)return {robots:{index:false}};
 const b=resolveBusiness(raw,lang);const label=lang==="fr"?"Services et rendez-vous":lang==="en"?"Services and bookings":"Servicios y reservas";
 return pageMetadata({path:"/servicios/"+slug,lang,title:label+" · "+b.name+" | Mis Labores",description:b.description,image:b.cover});
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!BUSINESSES.some(b=>b.slug===slug&&b.sector==="servicios"))notFound();
 return <ServiceCatalog slug={slug}/>;
}
