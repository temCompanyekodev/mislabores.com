"use client";
import { Mail } from "lucide-react";
import { PLATFORM_WHATSAPP } from "@/lib/whatsapp-contact";
const whatsapp=PLATFORM_WHATSAPP;
export function SocialContact({compact=false}:{compact?:boolean}){
 return <div className={compact?"flex flex-wrap items-center justify-center gap-3":"space-y-3"}>
  <a href="mailto:hola@mislabores.com" className="inline-flex items-center gap-2 hover:underline"><Mail size={16}/><span>hola@mislabores.com</span></a>
  <div className={compact?"flex items-center gap-3":"flex items-center gap-4"}>
   <a href={process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/"} target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded p-1 hover:opacity-75"><svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.85v-8.38H7.08V12h3.02V9.36c0-2.98 1.78-4.62 4.48-4.62 1.3 0 2.66.23 2.66.23v2.92h-1.5c-1.48 0-1.94.92-1.94 1.86V12h3.3l-.53 3.47h-2.77v8.38A12 12 0 0 0 24 12Z"/></svg></a>
   <a href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/"} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded p-1 hover:opacity-75"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
   <a href={"https://wa.me/"+whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="rounded p-1 hover:opacity-75"><svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true"><path d="M12 2a9.8 9.8 0 0 0-8.5 14.7L2 22l5.5-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-3 .8.8-2.9-.2-.4A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1a6.8 6.8 0 0 1-3.2-2.8c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4-.1-.5L9.6 7.8c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.8.4-.8.8-1.1 1.7-.5 3.1.7 1.6 2.7 4 5.7 5.3 2.5 1 3.3.8 4.1.1.5-.5.8-1.5.7-1.7-.2-.2-.5-.3-.8-.5Z"/></svg></a>
  </div>
 </div>
}
