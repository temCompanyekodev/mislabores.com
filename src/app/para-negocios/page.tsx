// src/app/para-negocios/page.tsx
import { getTranslations } from "next-intl/server";
import {
  Store,
  TrendingUp,
  MessageCircle,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { JoinBusinessModal } from "@/components/join-business-modal";

export default async function ParaNegociosPage() {
  const t = await getTranslations("ForBusinessPage");

  return (
    <main className="flex-1 pb-20">

      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. HERO — mismo gradiente que la home */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f4f0ff] via-[#fdf0f5] to-white pt-20 pb-16 md:pt-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center">

          <div className="inline-flex items-center gap-2 bg-background/70 border border-border/60 text-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6 shadow-sm backdrop-blur-md">
            <Sparkles className="size-4 text-primary" />
            {t("heroBadge", { defaultValue: "Únete al marketplace líder" })}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.02em] text-foreground max-w-4xl">
            {t("title")}
          </h1>

          <p className="mt-4 max-w-xl text-base sm:text-lg text-muted-foreground px-4">
            {t("subtitle")}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-3">
            <JoinBusinessModal triggerText={t("ctaButton")} />
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="rounded-full h-14 px-6 text-base font-semibold text-foreground hover:bg-background/60"
            >
              <a href="#benefits">
                Saber más <ArrowRight className="ml-1 size-4" />
              </a>
            </Button>
          </div>

          {/* Micro-prueba social */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            {[
              t("heroStats.businesses", { defaultValue: "1.200+ negocios" }),
              t("heroStats.cities", { defaultValue: "5 ciudades" }),
              t("heroStats.free", { defaultValue: "100% gratis" }),
            ].map((label) => (
              <span key={label} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-green-500" /> {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 2. BENEFICIOS — cards claras como las de la home */}
      {/* ────────────────────────────────────────────────────────── */}
      <section id="benefits" className="py-20 border-b border-border/40">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              {t("benefitsTitle")}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {t("benefitsSubtitle", {
                defaultValue:
                  "Todo lo que necesitas para digitalizar tu negocio, sin pagar por ello.",
              })}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: TrendingUp,
                title: t("benefits.visibility"),
                desc: t("benefits.visibilityDesc"),
                tint: "bg-primary/10 text-primary",
              },
              {
                icon: MessageCircle,
                title: t("benefits.whatsapp"),
                desc: t("benefits.whatsappDesc"),
                tint: "bg-green-500/10 text-green-600",
              },
              {
                icon: ShoppingBag,
                title: t("benefits.ecommerce"),
                desc: t("benefits.ecommerceDesc"),
                tint: "bg-orange-500/10 text-orange-500",
              },
            ].map(({ icon: Icon, title, desc, tint }) => (
              <Card
                key={title}
                className="p-8 border border-border/50 bg-card shadow-sm rounded-2xl flex flex-col items-start"
              >
                <div className={`grid size-14 place-items-center rounded-2xl ${tint} mb-6`}>
                  <Icon className="size-7" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. CÓMO FUNCIONA — pasos numerados, estilo editorial */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="py-20">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              {t("stepsTitle", { defaultValue: "Empieza en 3 pasos" })}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: t("steps.one", { defaultValue: "Solicita tu alta" }),
                desc: t("steps.oneDesc", {
                  defaultValue:
                    "Rellena el formulario con los datos básicos de tu negocio.",
                }),
              },
              {
                num: "02",
                title: t("steps.two", { defaultValue: "Verificamos" }),
                desc: t("steps.twoDesc", {
                  defaultValue:
                    "Revisamos tu solicitud y nos ponemos en contacto por WhatsApp.",
                }),
              },
              {
                num: "03",
                title: t("steps.three", { defaultValue: "Publica y crece" }),
                desc: t("steps.threeDesc", {
                  defaultValue:
                    "Tu negocio aparece en el directorio y empieza a recibir clientes.",
                }),
              },
            ].map((step) => (
              <div key={step.num} className="relative">
                <p className="font-display text-6xl font-bold text-primary/15 mb-4">{step.num}</p>
                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 4. CTA FINAL — mismo banner oscuro que la home */}
      {/* ────────────────────────────────────────────────────────── */}
      <Container className="pb-20 pt-10">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-zinc-950 px-6 py-16 text-center shadow-2xl sm:px-16 sm:py-24">
          <div className="absolute -top-24 -right-24 size-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 size-96 rounded-full bg-purple-500/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-sm">
              <Store className="size-3.5" />
              Mis Labores
            </div>

            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
              {t("finalTitle", {
                defaultValue: "Tu negocio, donde tus clientes buscan",
              })}
            </h2>

            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-zinc-400">
              {t("finalSubtitle", {
                defaultValue:
                  "Miles de personas ya están buscando lo que ofreces. No les hagas esperar.",
              })}
            </p>

            <div className="mt-8 flex justify-center">
              <JoinBusinessModal triggerText={t("ctaButton")} />
            </div>

            <p className="mt-6 text-xs text-zinc-500">
              {t("noCard", {
                defaultValue: "Sin tarjetas, sin comisiones, sin compromisos.",
              })}
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}