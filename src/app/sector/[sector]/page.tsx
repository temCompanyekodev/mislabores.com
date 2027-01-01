// src/app/sector/[sector]/page.tsx
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Flame } from "lucide-react";
import * as Icons from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { SectorDirectory } from "@/components/sector-directory";
import { localeOf, pageMetadata } from "@/lib/seo";
import { getLocale } from "next-intl/server";
import { resolveSector } from "@/lib/localize";
import { SECTORS } from "@/data/db";

export async function generateMetadata({params}:{params:Promise<{sector:string}>}){
 const {sector}=await params;const lang=localeOf(await getLocale());const raw=SECTORS.find(s=>s.slug===sector);
 if(!raw)return {robots:{index:false}};
 const s=resolveSector(raw,lang);
 return pageMetadata({path:"/sector/"+sector,lang,title:s.name+" | Mis Labores",description:s.description});
}
export const instant = false;

export default async function SectorPage({
  params,
}: {
  params: Promise<{ sector: string }>;
}) {
  const { sector } = await params;
  if (sector === "tiendas") redirect("/tiendas");
  const sectorData = SECTORS.find((s) => s.slug === sector);

  if (!sectorData) {
    notFound();
  }

  const t = await getTranslations("Common");
  const tSector = await getTranslations("Sector");

  const Icon = (Icons as any)[sectorData.icon] || Icons.Store;
  const isRestaurant = sector === "restaurantes";

  return (
    <main className="flex-1 bg-background min-h-screen">
      <section className={`relative overflow-hidden pt-12 pb-16 ${
        isRestaurant 
          ? "bg-gradient-to-b from-orange-50 via-amber-50/50 to-background" 
          : "bg-gradient-to-b from-[#f4f0ff] via-[#fdf0f5] to-background"
      }`}>
        <Container className="flex flex-col items-center text-center">
          
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">{t("home")}</Link>
            <ChevronRight className="size-4 opacity-50" />
            <span className="font-medium text-foreground capitalize">{sectorData.name}</span>
          </nav>

          <div className={`mb-6 relative grid size-20 place-items-center rounded-3xl bg-background shadow-lg ${
            isRestaurant ? "shadow-orange-500/20" : "shadow-primary/10"
          } border border-border/50`}>
            {isRestaurant && (
              <div className="absolute -top-3 -right-3 bg-orange-500 text-white p-1.5 rounded-full shadow-md">
                <Flame className="size-5" />
              </div>
            )}
            <Icon className={`size-10 ${isRestaurant ? "text-orange-500" : "text-primary"}`} />
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {sectorData.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">
            {tSector("inGuinea", { name: sectorData.name })}{" "}
            {isRestaurant && tSector("restaurantDesc")}
          </p>
        </Container>
      </section>

      <SectorDirectory sectorSlug={sectorData.slug} />
    </main>
  );
}