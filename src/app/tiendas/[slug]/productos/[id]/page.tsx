import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { BUSINESSES } from "@/data/db";
import { resolveBusiness } from "@/lib/localize";
import { productImage, productPrice } from "@/lib/shop-products";
import { localeOf, localizedUrl, pageMetadata, seoCopy } from "@/lib/seo";
import { ProductDetail } from "@/components/product-detail";
type Props={params:Promise<{slug:string;id:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug,id}=await params;const lang=localeOf(await getLocale());
 const raw=BUSINESSES.find(b=>b.slug===slug&&b.sector==="tiendas");
 const shop=raw?resolveBusiness(raw,lang):undefined;const item=shop?.catalog.find(i=>i.id===id&&i.active!==false);
 if(!shop||!item)return {title:lang==="fr"?"Produit indisponible":lang==="en"?"Product unavailable":"Producto no disponible",robots:{index:false}};
 const title=item.name+" · "+shop.name+" | Mis Labores";
 const description=item.description || seoCopy[lang].available+" "+shop.name+" · "+shop.city+".";
 return pageMetadata({path:"/tiendas/"+slug+"/productos/"+id,lang,title,description,image:productImage(item,shop,shop.catalog.indexOf(item))});
}
export default async function Page({params}:Props){
 const {slug,id}=await params;const lang=localeOf(await getLocale());
 const raw=BUSINESSES.find(b=>b.slug===slug&&b.sector==="tiendas");if(!raw)notFound();
 const shop=resolveBusiness(raw,lang);const item=shop.catalog.find(i=>i.id===id&&i.active!==false);
 const structured=item?{"@context":"https://schema.org","@type":"Product",name:item.name,description:item.description || seoCopy[lang].available+" "+shop.name,image:[productImage(item,shop,shop.catalog.indexOf(item))],url:localizedUrl("/tiendas/"+slug+"/productos/"+id,lang),offers:{"@type":"Offer",price:productPrice(item,"XAF"),priceCurrency:"XAF",availability:"https://schema.org/InStock",seller:{"@type":"Organization",name:shop.name}}}:null;
 return <>{structured&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,"\u003c")}}/>}<ProductDetail slug={slug} id={id}/></>;
}
