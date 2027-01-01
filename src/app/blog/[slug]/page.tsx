import { getLocale } from "next-intl/server";
import { localizeArticle } from "@/lib/article-localization";
import { ARTICLES } from "@/data/articles";
import { localeOf, pageMetadata } from "@/lib/seo";
import { BlogView } from "@/components/blog-view";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=ARTICLES.find(x=>x.slug===slug&&x.published);const lang=localeOf(await getLocale());
 const localized=a?localizeArticle(a,lang):undefined;
 return localized?pageMetadata({path:"/blog/"+slug,lang,title:localized.title+" | Mis Labores",description:localized.meta,image:localized.image}):{robots:{index:false}};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <BlogView slug={slug}/>}
