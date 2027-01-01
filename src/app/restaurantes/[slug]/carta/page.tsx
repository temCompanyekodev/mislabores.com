import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { BUSINESSES } from "@/data/db";
import { resolveBusiness } from "@/lib/localize";
import { localeOf, pageMetadata } from "@/lib/seo";
import { RestaurantCatalog } from "@/components/restaurant-catalog";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const lang=localeOf(await getLocale());const raw=BUSINESSES.find(b=>b.slug===slug);
 if(!raw)return {robots:{index:false}};
 const b=resolveBusiness(raw,lang);const label=lang==="fr"?"Carte":lang==="en"?"Menu":"Carta";
 return pageMetadata({path:"/restaurantes/"+slug+"/carta",lang,title:label+" · "+b.name+" | Mis Labores",description:b.description,image:b.cover});
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!BUSINESSES.some(b=>b.slug===slug&&b.sector==="restaurantes"))notFound();
 return <RestaurantCatalog slug={slug}/>;
}
