// src/components/booking/booking-sheet.tsx
"use client";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp-messages";
import { productPrice } from "@/lib/shop-products";

import { useEffect, useMemo, useState } from "react";
import { format, parse, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarCheck, Check, Clock, User, Phone, FileText, MessageCircle, ArrowLeft, CalendarDays, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useApp } from "@/context/app-context";
import { useBooking } from "@/store/use-booking";
import { formatPrice } from "@/lib/format";
import { getBookingConfig, getDaySchedule, generateSlots, getAvailableDays } from "@/lib/booking";
import type { BookingConfig } from "@/lib/booking";
import type { Business, CatalogItem } from "@/lib/types";

interface BookingSheetProps {
  business: Business;
  preselectedService?: CatalogItem; // ← NUEVO
  trigger?: React.ReactNode;        // ← NUEVO
}

export function BookingSheet({ business, preselectedService, trigger }: BookingSheetProps) {
  const [open, setOpen] = useState(false);
  const { step, reset, setDraft, setStep } = useBooking();
  const { currency, lang } = useApp();
  
  const config = useMemo(() => getBookingConfig(business.slug), [business.slug]);
  const services = business.catalog.filter((i) => i.type === "service" && i.active !== false);

  // ✅ Si viene un servicio preseleccionado, autocompletamos y saltamos al paso 2
  useEffect(() => {
    if (open && preselectedService) {
      const price = productPrice(preselectedService,currency);

      setDraft({
        serviceId: preselectedService.id,
        serviceName: preselectedService.name,
        servicePrice: price,
        serviceDuration: preselectedService.duration ?? 60,
      });
      setStep("datetime");
    }
  }, [open, preselectedService, currency, setDraft, setStep]);

  if (services.length === 0) return null;

  const handleClose = (o: boolean) => {
    setOpen(o);
    if (!o) reset();
  };

  const titles = {
    service: "Elige el servicio",
    datetime: "Elige fecha y hora",
    form: "Tus datos",
    summary: "Confirmar reserva",
    success: "Solicitud preparada",
  };

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetTrigger asChild>
        {/* ✅ Usa el trigger personalizado si se pasa, o el botón por defecto */}
        {trigger ?? (
          <Button className="w-full rounded-full h-12 bg-[#25D366] hover:bg-[#20ba56] text-white shadow-md text-base font-semibold gap-2">
            <CalendarCheck className="size-5" /> Reservar cita
          </Button>
        )}
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 overflow-hidden">
        <SheetHeader className="p-6 border-b bg-muted/10">
          <SheetTitle className="text-xl">{titles[step]}</SheetTitle>
          <p translate="no" className="text-sm text-muted-foreground">{business.name}</p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {step === "service" && <ServiceStep services={services} />}
          {step === "datetime" && <DateTimeStep config={config} />}
          {step === "form" && <FormStep />}
          {step === "summary" && <SummaryStep business={business} />}
          {step === "success" && <SuccessStep onClose={() => handleClose(false)} />}
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ═══════════════════════════════════════════════════════════
// PASO 1 — SERVICIO (con imagen y duración real)
// ═══════════════════════════════════════════════════════════
function ServiceStep({ services }: { services: CatalogItem[] }) {
  const { currency, lang } = useApp();
  const { draft, setDraft, setStep } = useBooking();

  return (
    <div className="p-6 space-y-3">
      {services.map((s) => {
        const price = productPrice(s,currency);
        const selected = draft.serviceId === s.id;
        const duration = s.duration ?? 60;

        return (
          <button
            key={s.id}
            onClick={() => {
              setDraft({
                serviceId: s.id,
                serviceName: s.name,
                servicePrice: price,
                serviceDuration: duration,
              });
              setStep("datetime");
            }}
            className={`w-full text-left p-3 rounded-xl border transition-all flex gap-3 ${
              selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"
            }`}
          >
            {/* ✅ Imagen del servicio */}
            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
              {s.image ? (
                <img src={s.image} alt={s.name} className="object-cover w-full h-full" />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Clock className="size-6 text-muted-foreground/30" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <p translate="no" className="font-semibold text-sm">{s.name}</p>
                {s.description && <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{s.description}</p>}
              </div>
              <div className="flex items-center gap-3 mt-2 text-xs">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-3" /> {duration} min
                </span>
                <span className="font-bold text-primary">
                  {formatPrice({ XAF: price, EUR: price, USD: price }, currency)}
                </span>
              </div>
            </div>

            {selected && <Check className="size-5 text-primary shrink-0 self-center" />}
          </button>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// PASO 2 — FECHA + HORA
// ═══════════════════════════════════════════════════════════
function DateTimeStep({ config }: { config: BookingConfig }) {
  const { draft, setDraft, setStep } = useBooking();
  const days = useMemo(() => getAvailableDays(config), [config]);

  const slots = useMemo(() => {
    if (!draft.date || !draft.serviceDuration) return [];
    const date = parse(draft.date, "yyyy-MM-dd", new Date());
    const day = getDaySchedule(date, config.schedule);
    if (!day) return [];
    return generateSlots(date, day, config.slotDuration, config.bookings, draft.serviceDuration);
  }, [draft.date, draft.serviceDuration, config]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <p className="text-sm font-semibold mb-3">Selecciona un día</p>
        <div className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden">
          {days.map((d) => {
            const dateStr = format(d, "yyyy-MM-dd");
            const selected = draft.date === dateStr;
            const isToday = isSameDay(d, new Date());
            return (
              <button
                key={dateStr}
                onClick={() => setDraft({ date: dateStr, time: undefined })}
                className={`shrink-0 w-16 py-2 rounded-xl border text-center transition-all ${
                  selected ? "border-primary bg-primary text-white" : "border-border hover:border-primary/50"
                }`}
              >
                <p className={`text-[10px] uppercase font-semibold ${selected ? "text-white/80" : "text-muted-foreground"}`}>
                  {format(d, "EEE", { locale: es }).slice(0, 3)}
                </p>
                <p className="text-lg font-bold">{format(d, "d")}</p>
                <p className={`text-[9px] ${selected ? "text-white/80" : "text-muted-foreground"}`}>
                  {isToday ? "Hoy" : format(d, "MMM", { locale: es }).slice(0, 3)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {draft.date && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold">Horas disponibles</p>
            <span className="text-xs text-muted-foreground">{slots.filter((s) => s.available).length} huecos</span>
          </div>
          {slots.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No hay horarios disponibles.</p>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {slots.map((slot) => {
                const selected = draft.time === slot.time;
                return (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => { setDraft({ time: slot.time }); setStep("form"); }}
                    className={`py-2 rounded-lg text-sm font-medium transition-all ${
                      !slot.available
                        ? "bg-muted/30 text-muted-foreground/40 line-through cursor-not-allowed"
                        : selected
                        ? "bg-primary text-white"
                        : "bg-background border border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// PASO 3 — FORMULARIO
// ═══════════════════════════════════════════════════════════
function FormStep() {
  const { draft, setDraft, setStep } = useBooking();
  const [form, setForm] = useState({
    clientName: draft.clientName || "",
    clientPhone: draft.clientPhone || "",
    clientNotes: draft.clientNotes || "",
  });

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setDraft(form); setStep("summary"); }}
      className="p-6 space-y-5"
    >
      <div className="space-y-1.5">
        <label className="text-sm font-semibold flex items-center gap-2">
          <User className="size-4 text-muted-foreground" /> Nombre completo
        </label>
        <Input required value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} placeholder="Ej. Ana María" className="h-11" />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-semibold flex items-center gap-2">
          <Phone className="size-4 text-muted-foreground" /> Teléfono
        </label>
        <Input required type="tel" value={form.clientPhone} onChange={(e) => setForm({ ...form, clientPhone: e.target.value })} placeholder="+240 ..." className="h-11" />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-semibold flex items-center gap-2">
          <FileText className="size-4 text-muted-foreground" /> Notas (opcional)
        </label>
        <textarea value={form.clientNotes} onChange={(e) => setForm({ ...form, clientNotes: e.target.value })} placeholder="Alergias, preferencias..." className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
      </div>

      <Button type="submit" className="w-full h-12 rounded-full font-bold">Continuar</Button>
    </form>
  );
}

// ═══════════════════════════════════════════════════════════
// PASO 4 — RESUMEN
// ═══════════════════════════════════════════════════════════
function SummaryStep({ business }: { business: Business }) {
  const { currency, lang } = useApp();
  const { draft, setStep } = useBooking();

  const dateLabel = draft.date
    ? format(parse(draft.date, "yyyy-MM-dd", new Date()), "EEEE d 'de' MMMM", { locale: es })
    : "";

  const handleConfirm = () => {
    const message=serviceMessage({business:business.name,service:draft.serviceName||"",date:draft.date||"",time:draft.time||"",duration:draft.serviceDuration||0,price:draft.servicePrice||0,currency,lang,name:draft.clientName,phone:draft.clientPhone,notes:draft.clientNotes});
    window.open(whatsappLink(message,business.whatsapp), "_blank");
    setStep("success");
  };

  return (
    <div className="p-6 space-y-4">
      <div className="bg-muted/30 rounded-xl p-4 space-y-3 text-sm">
        <div className="flex items-center gap-2"><CalendarDays className="size-4 text-primary" /><span className="capitalize font-medium">{dateLabel}</span></div>
        <div className="flex items-center gap-2"><Clock className="size-4 text-primary" /><span>{draft.time} · {draft.serviceDuration} min</span></div>
        <div className="flex items-center gap-2"><User className="size-4 text-primary" /><span>{draft.clientName} · {draft.clientPhone}</span></div>
        <hr className="border-border/50" />
        <div className="flex justify-between font-semibold">
          <span>{draft.serviceName}</span>
          <span className="text-primary">
            {draft.servicePrice ? formatPrice({ XAF: draft.servicePrice, EUR: draft.servicePrice, USD: draft.servicePrice }, currency) : ""}
          </span>
        </div>
      </div>

      <Button onClick={handleConfirm} className="w-full h-14 rounded-full bg-[#25D366] hover:bg-[#20ba56] text-white font-bold text-base gap-2 shadow-lg shadow-[#25D366]/20">
        <MessageCircle className="size-5" /> Confirmar por WhatsApp
      </Button>

      <Button variant="ghost" onClick={() => setStep("form")} className="w-full rounded-full gap-2 text-sm">
        <ArrowLeft className="size-4" /> Volver a editar
      </Button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// PASO 5 — ÉXITO
// ═══════════════════════════════════════════════════════════
function SuccessStep({ onClose }: { onClose: () => void }) {
  return (
    <div className="p-8 flex flex-col items-center text-center space-y-4">
      <div className="grid size-20 place-items-center rounded-full bg-green-500/10 text-green-600">
        <CheckCircle2 className="size-12" />
      </div>
      <h3 className="text-xl font-bold">Solicitud preparada</h3>
      <p className="text-sm text-muted-foreground max-w-xs">
        Envía el mensaje desde WhatsApp para solicitar la cita. El negocio confirmará la disponibilidad.
      </p>
      <Button onClick={onClose} className="w-full rounded-full h-12 mt-4">Cerrar</Button>
    </div>
  );
}