// src/components/join-business-modal.tsx
"use client";

import { PLATFORM_WHATSAPP } from "@/lib/whatsapp-contact";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, ChevronRight, FileText, Store } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useData } from "@/context/data-context";

export function JoinBusinessModal({ triggerText }: { triggerText: string }) {
  const t = useTranslations("ForBusinessPage.modal");
  const { sectors } = useData();
  const [step, setStep] = useState<"terms" | "form">("terms");
  const [isOpen, setIsOpen] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [formData, setFormData] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    sector: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generar mensaje de WhatsApp para el administrador de la plataforma
    let message = `*NUEVA SOLICITUD DE REGISTRO - Mis Labores*\n\n`;
    message += `🏢 *Negocio:* ${formData.businessName}\n`;
    message += `👤 *Dueño:* ${formData.ownerName}\n`;
    message += `📞 *Teléfono:* ${formData.phone}\n`;
    message += `📂 *Sector:* ${formData.sector}\n\n`;
    message += `_He aceptado los términos y condiciones de uso._`;

    // Reemplaza este número con el número de soporte de la plataforma
    const supportWhatsapp = PLATFORM_WHATSAPP; 
    
    window.open(`https://wa.me/${supportWhatsapp}?text=${encodeURIComponent(message)}`, "_blank");
    
    // Mostrar éxito y cerrar
    alert(t("success"));
    setIsOpen(false);
    setStep("terms");
    setAcceptedTerms(false);
    setFormData({ businessName: "", ownerName: "", phone: "", sector: "" });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="rounded-full h-14 px-8 text-lg font-bold shadow-xl shadow-primary/20 transition-transform hover:scale-105">
          <Store className="size-5 mr-2" /> {triggerText}
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden rounded-3xl">
        <DialogHeader className="p-6 border-b bg-muted/10">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Store className="size-6 text-primary" /> 
            {step === "terms" ? t("title") : t("formTitle")}
          </DialogTitle>
        </DialogHeader>

        {/* PASO 1: TÉRMINOS Y CONDICIONES */}
        {step === "terms" && (
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <FileText className="size-5 text-primary" /> {t("termsTitle")}
            </div>
            
            <div className="h-64 overflow-y-auto bg-muted/30 p-4 rounded-xl text-sm text-muted-foreground leading-relaxed border border-border/50">
              {t("termsText")}
            </div>

            <label className="flex items-start gap-3 p-3 rounded-xl border border-border bg-background cursor-pointer hover:bg-muted/20 transition-colors">
              <input 
                type="checkbox" 
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 size-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm font-medium">{t("acceptTerms")}</span>
            </label>

            <Button 
              onClick={() => setStep("form")} 
              disabled={!acceptedTerms}
              className="w-full h-12 rounded-full font-bold text-base gap-2"
            >
              {t("continue")} <ChevronRight className="size-4" />
            </Button>
          </div>
        )}

        {/* PASO 2: FORMULARIO DE SOLICITUD */}
        {step === "form" && (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">{t("businessName")}</label>
              <Input required name="businessName" value={formData.businessName} onChange={handleInputChange} placeholder="Ej. Restaurante El Paraíso" className="h-11" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">{t("ownerName")}</label>
              <Input required name="ownerName" value={formData.ownerName} onChange={handleInputChange} placeholder="Ej. Juan Pérez" className="h-11" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">{t("phone")}</label>
              <Input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+240 555 000 000" className="h-11" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold">{t("sector")}</label>
              <select 
                required 
                name="sector" 
                value={formData.sector} 
                onChange={handleInputChange}
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="" disabled>Selecciona un sector</option>
                {sectors.map(s => (
                  <option key={s.slug} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>

            <Button type="submit" className="w-full h-14 rounded-full bg-[#25D366] hover:bg-[#20ba56] text-white font-bold text-lg mt-4 shadow-lg shadow-[#25D366]/20">
              {t("submit")}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}