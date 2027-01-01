"use client";
import { useApp } from "@/context/app-context";
import { localizeArticle } from "@/lib/article-localization";
import Link from "next/link";
import { useCommunity } from "@/services/community-repository";
import { Container } from "@/components/layout/container";
import { useState } from "react";
export function BlogView({slug}:{slug?:string}){
 const {lang}=useApp();const {articles}=useCommunity();const [sector,setSector]=useState("all");
 const published=articles.filter(a=>a.published && a.date<=new Date().toISOString().slice(0,10)).map(a=>localizeArticle(a,lang));
 const article=published.find(a=>a.slug===slug);
 if(slug) return <Container className="py-10"><Link href="/blog" className="text-sm underline">← {lang==="fr"?"Retour au blog":lang==="en"?"Back to blog":"Volver al blog"}</Link>
 {article ? <article className="mx-auto mt-6 max-w-3xl"><p className="text-sm text-muted-foreground">{article.sector} · {article.date}</p><h1 className="mt-3 font-display text-4xl font-bold">{article.title}</h1><p className="mt-3 text-lg text-muted-foreground">{article.excerpt}</p><img src={article.image} alt="" className="my-6 aspect-video w-full rounded-2xl object-cover"/>
 {article.body.split("\n").filter(Boolean).map((p,i)=><p key={i} className="mb-4 leading-relaxed">{p}</p>)}
 {article.business && <Link href={"/negocios/"+article.business} className="underline">{lang==="fr"?"Voir le commerce associé":lang==="en"?"View related business":"Ver negocio relacionado"}</Link>}</article> : <p className="mt-6">Artículo no disponible.</p>}</Container>;
 return <Container className="py-10"><p className="text-sm text-muted-foreground">Mis Labores</p><h1 className="mt-1 font-display text-4xl font-bold">Blog</h1><p className="mt-2 text-muted-foreground">{lang==="fr"?"Actualités et guides sur les commerces locaux.":lang==="en"?"News and guides about local businesses.":"Novedades y guías sobre negocios locales."}</p>
 <select value={sector} onChange={e=>setSector(e.target.value)} className="my-6 rounded-lg border bg-background p-2"><option value="all">Todos los sectores</option><option value="tiendas">Tiendas</option><option value="restaurantes">Restaurantes</option><option value="servicios">Servicios</option></select>
 <div className="grid gap-6 md:grid-cols-3">{published.filter(a=>sector==="all"||a.sector===sector).map(a=><Link key={a.slug} href={"/blog/"+a.slug} className="overflow-hidden rounded-2xl border bg-card"><img src={a.image} alt="" className="aspect-video w-full object-cover"/><div className="p-5"><p className="text-xs text-muted-foreground">{a.sector} · {a.date}</p><h2 className="mt-2 text-xl font-bold">{a.title}</h2><p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p></div></Link>)}</div></Container>
}
