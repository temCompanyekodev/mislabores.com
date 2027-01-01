import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { BUSINESSES } from "@/data/db";
import { resolveBusiness } from "@/lib/localize";
import { localeOf, pageMetadata } from "@/lib/seo";
import { Marketplace } from "@/components/marketplace";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const lang=localeOf(await getLocale());const raw=BUSINESSES.find(b=>b.slug===slug&&b.sector==="tiendas");
 if(!raw)return {robots:{index:false}};
 const shop=resolveBusiness(raw,lang);
 return pageMetadata({path:"/tiendas/"+slug,lang,title:shop.name+" | Mis Labores",description:shop.description,image:shop.cover});
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!BUSINESSES.some(b=>b.slug===slug&&b.sector==="tiendas"))notFound();
 return <Marketplace key={slug} slug={slug}/>;
}
