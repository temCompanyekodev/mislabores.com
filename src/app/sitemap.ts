import type { MetadataRoute } from "next";
import { BUSINESSES } from "@/data/db";
import { ARTICLES } from "@/data/articles";
import { locales, localizedUrl } from "@/lib/seo";
export default function sitemap():MetadataRoute.Sitemap{
 const paths=["/","/negocios","/tiendas","/mapa","/blog","/sector/restaurantes","/sector/servicios",
 ...BUSINESSES.flatMap(b=>b.sector==="tiendas"?["/tiendas/"+b.slug,...b.catalog.filter(i=>i.active!==false).map(i=>"/tiendas/"+b.slug+"/productos/"+i.id)]:b.sector==="restaurantes"?["/negocios/"+b.slug,"/restaurantes/"+b.slug+"/carta"]:["/negocios/"+b.slug]),
 ...ARTICLES.filter(a=>a.published).map(a=>"/blog/"+a.slug)];
 return paths.flatMap(path=>locales.map(lang=>({url:localizedUrl(path,lang),alternates:{languages:Object.fromEntries(locales.map(l=>[l,localizedUrl(path,l)]))}})));
}
