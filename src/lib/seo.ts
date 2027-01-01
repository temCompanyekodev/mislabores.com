import type { Metadata } from "next";
export type SiteLocale="es"|"en"|"fr";
export const locales:SiteLocale[]=["es","en","fr"];
export function localeOf(value?:string|null):SiteLocale{return value==="en"||value==="fr"?value:"es"}
export const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL || "https://mislabores.com").replace(/\/$/,"");
export function localizedUrl(path:string,lang:SiteLocale){
 const url=new URL(path,siteUrl);url.searchParams.set("lang",lang);return url.toString();
}
export const seoCopy={
 es:{title:"Mis Labores · Negocios locales de Guinea Ecuatorial",description:"Descubre tiendas, restaurantes y servicios locales en Guinea Ecuatorial. Consulta catálogos y contacta por WhatsApp.",product:"Producto de",available:"Consulta este producto en"},
 en:{title:"Mis Labores · Local businesses in Equatorial Guinea",description:"Discover local shops, restaurants and services in Equatorial Guinea. Browse catalogs and contact businesses on WhatsApp.",product:"Product from",available:"Explore this product at"},
 fr:{title:"Mis Labores · Commerces locaux de Guinée équatoriale",description:"Découvrez les boutiques, restaurants et services locaux en Guinée équatoriale. Consultez les catalogues et contactez-les sur WhatsApp.",product:"Produit de",available:"Découvrez ce produit chez"}
};
export function pageMetadata({path,lang,title,description,image}:{path:string;lang:SiteLocale;title:string;description:string;image?:string}):Metadata{
 const url=localizedUrl(path,lang);
 return {title:{absolute:title},description,
 alternates:{canonical:url,languages:Object.fromEntries(locales.map(l=>[l,localizedUrl(path,l)]))},
 openGraph:{type:"website",siteName:"Mis Labores",title,description,url,locale:lang==="fr"?"fr_FR":lang==="en"?"en_GB":"es_ES",alternateLocale:locales.filter(l=>l!==lang).map(l=>l==="fr"?"fr_FR":l==="en"?"en_GB":"es_ES"),...(image?{images:[{url:new URL(image,siteUrl).toString(),alt:title}]}:{})},
 twitter:{card:image?"summary_large_image":"summary",title,description,...(image?{images:[new URL(image,siteUrl).toString()]}:{})}};
}
