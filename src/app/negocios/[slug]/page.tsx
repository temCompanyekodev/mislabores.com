import { PLATFORM_WHATSAPP } from "@/lib/whatsapp-contact";
// src/app/negocios/[slug]/page.tsx
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import {
  ChevronRight, MapPin, Star, Share2, Heart,
  CheckCircle2, ShoppingBag, MessageCircle, ExternalLink, UtensilsCrossed,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { BusinessReviews } from "@/components/business-reviews";
import { BusinessTabs } from "@/components/ui/business-tabs";
import { BUSINESSES } from "@/data/db";
import { localeOf, pageMetadata } from "@/lib/seo";
import { resolveBusiness } from "@/lib/localize";
import MapViewDetail from "@/components/map-view-detail-wrapper";
import { BookingSheet } from "@/components/booking/booking-sheet"; // ✅ Ya lo tienes

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const lang=localeOf(await getLocale());const raw=BUSINESSES.find(b=>b.slug===slug);
 if(!raw)return {robots:{index:false}};
 const b=resolveBusiness(raw,lang);
 return pageMetadata({path:"/negocios/"+slug,lang,title:b.name+" | Mis Labores",description:b.description,image:b.cover});
}
export const instant = false;

export default async function BusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const raw = BUSINESSES.find((b) => b.slug === slug);

  if (!raw) notFound();
  if (raw.sector === "tiendas") redirect(`/tiendas/${raw.slug}`);

  const lang = await getLocale();
  const business = resolveBusiness(raw, lang);

  const t = await getTranslations("Common");
  const tBiz = await getTranslations("Business");

  const waMessage = encodeURIComponent(
    `Hola ${business.name}, os contacto desde Mis Labores. Me gustaría hacer una consulta/pedido.`
  );
  const whatsappUrl = `https://wa.me/${PLATFORM_WHATSAPP}?text=${waMessage}`;
  
  const isRestaurant = business.sector === "restaurantes";

  return (
    <main className="flex-1 bg-background pb-20 pt-6">
      <Container>

        {/* BREADCRUMB Y CABECERA */}
        <nav className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">{t("home")}</Link>
          <ChevronRight className="size-3" />
          <Link href="/negocios" className="hover:text-foreground">{t("businesses")}</Link>
          <ChevronRight className="size-3" />
          <span className="text-foreground">{business.category}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div>
            <h1 translate="no" className="font-display text-4xl font-bold tracking-tight text-foreground">
              {business.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <div className="flex items-center gap-1 font-semibold">
                <Star className="size-4 fill-foreground text-foreground" />
                {business.rating}
              </div>
              <span className="text-muted-foreground">{tBiz("reviewsCount")}</span>
              <span className="text-muted-foreground">·</span>
              {business.isOpen ? (
                <span className="flex items-center gap-1 text-green-600 font-medium">
                  <span className="size-1.5 rounded-full bg-green-600"></span> {tBiz("openNow")}
                </span>
              ) : (
                <span className="flex items-center gap-1 text-red-500 font-medium">
                  <span className="size-1.5 rounded-full bg-red-500"></span> {t("closed")}
                </span>
              )}
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground">{business.address}</span>
              <Link href="#mapa" className="text-primary hover:underline font-medium">{tBiz("howToGetThere")}</Link>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="rounded-full size-10 border-border/60">
              <Share2 className="size-4 text-muted-foreground" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full size-10 border-border/60">
              <Heart className="size-4 text-muted-foreground" />
            </Button>
          </div>
        </div>

        {/* GALERÍA */}
        <div className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-3 h-[300px] md:h-[400px]">
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden bg-muted h-full">
            <Image src={business.cover} alt={business.name} fill className="object-cover hover:scale-105 transition-transform duration-700" priority />
          </div>
          <div className="hidden md:flex flex-col gap-3 h-full">
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-muted">
              <Image src={business.cover} alt="Interior" fill className="object-cover" />
            </div>
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-muted">
              <Image src={business.cover} alt="Producto" fill className="object-cover" />
              <Button className="absolute bottom-3 right-3 bg-background text-foreground hover:bg-muted rounded-full text-xs h-8 px-4 shadow-sm">
                {tBiz("viewAllImages")}
              </Button>
            </div>
          </div>
        </div>

        {/* CONTENIDO */}
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">
            <section id="catalogo">
              <BusinessTabs business={business} />
            </section>

            <BusinessReviews slug={business.slug}/>

            {/* Acerca de & MAPA */}
            <section className="pt-8 border-t border-border/60">
              <h2 className="text-2xl font-bold tracking-tight mb-4">{tBiz("aboutTitle")}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">{business.description}</p>

              <div id="mapa">
                <MapViewDetail
                  center={[business.coords.lat, business.coords.lng]}
                  name={business.name}
                  address={`${business.address}, ${business.city}`}
                />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{business.address}, {business.city}</p>
            </section>

            {/* Horario */}
            <section className="pt-8 border-t border-border/60 grid sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">{tBiz("openingHours")}</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>{tBiz("days.monday")}</span> <span className="text-muted-foreground">8:30 - 18:30</span></li>
                  <li className="flex justify-between"><span>{tBiz("days.tuesday")}</span> <span className="text-muted-foreground">8:30 - 18:30</span></li>
                  <li className="flex justify-between"><span>{tBiz("days.wednesday")}</span> <span className="text-muted-foreground">8:30 - 18:30</span></li>
                  <li className="flex justify-between"><span>{tBiz("days.thursday")}</span> <span className="text-muted-foreground">8:30 - 18:30</span></li>
                  <li className="flex justify-between"><span>{tBiz("days.friday")}</span> <span className="text-muted-foreground">8:30 - 18:30</span></li>
                  <li className="flex justify-between"><span>{tBiz("days.saturday")}</span> <span className="text-muted-foreground">8:30 - 18:30</span></li>
                  <li className="flex justify-between text-red-500 font-medium"><span>{tBiz("days.sunday")}</span> <span>{t("closed")}</span></li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">{tBiz("additionalInfo")}</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-green-500" /> {tBiz("kidsAllowed")}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-green-500" /> {tBiz("whatsappOrders")}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-green-500" /> {tBiz("paymentMethods")}</li>
                </ul>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-border/60 bg-background p-6 shadow-xl shadow-black/[0.03]">
              <h3 translate="no" className="font-bold text-xl mb-1">{business.name}</h3>
              <div className="flex items-center gap-2 text-sm mb-6">
                <div className="flex items-center gap-1 font-semibold">
                  <Star className="size-4 fill-foreground text-foreground" /> {business.rating}
                </div>
                <span className="text-muted-foreground">{tBiz("reviewsCount")}</span>
              </div>

              {business.sector === "tiendas" ? (
                <div className="space-y-3 mb-6">
                  <Button asChild className="w-full rounded-full h-12 bg-foreground text-background hover:bg-foreground/90 shadow-md text-base font-semibold">
                    <a href="#catalogo">
                      <ShoppingBag className="size-5 mr-2" /> Ver catálogo de la tienda
                    </a>
                  </Button>
                  
                  <Button asChild variant="outline" className="w-full rounded-full h-12 gap-2 text-base font-medium border-border/80 mt-2">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-5" /> {tBiz("askWhatsapp")}
                    </a>
                  </Button>
                </div>
              ) : isRestaurant ? (
                <div className="space-y-3 mb-6">
                  <Button asChild className="w-full rounded-full h-12 bg-orange-500 hover:bg-orange-600 text-white shadow-md text-base font-semibold">
                    <a href={`/restaurantes/${business.slug}/carta`}><UtensilsCrossed className="size-5 mr-2" /> {tBiz("viewDigitalMenu")}</a>
                  </Button>
                  <Button asChild variant="outline" className="w-full rounded-full h-12 gap-2 text-base font-medium border-border/80">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-5" /> {tBiz("callAsk")}
                    </a>
                  </Button>
                </div>
              ) : (
                /* ✅ AQUÍ REEMPLAZAMOS EL BOTÓN VERDE POR EL COMPONENTE DE RESERVAS */
                <div className="space-y-3 mb-6">
                  <BookingSheet business={business} />
                  <Button asChild variant="outline" className="w-full rounded-full h-12"><a href={`/servicios/${business.slug}`}>{tBiz("servicesTitle")}</a></Button>
                  <Button asChild variant="outline" className="w-full rounded-full h-12 gap-2 text-base font-medium border-border/80">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-5" /> Consultar por WhatsApp
                    </a>
                  </Button>
                </div>
              )}

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  {business.isOpen ? (
                    <div className="mt-0.5 flex items-center gap-1.5 text-green-600 font-medium"><span className="size-2 rounded-full bg-green-600"></span> {t("open")}</div>
                  ) : (
                    <div className="mt-0.5 flex items-center gap-1.5 text-red-500 font-medium"><span className="size-2 rounded-full bg-red-500"></span> {t("closed")}</div>
                  )}
                  <span className="text-muted-foreground">{tBiz("untilTime")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-foreground">{business.address}</p>
                    <p className="text-muted-foreground">{business.city}</p>
                    <Link href="#mapa" className="text-primary hover:underline mt-1 inline-block">{tBiz("howToGetThere")}</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}