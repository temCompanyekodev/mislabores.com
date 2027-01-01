"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, ClipboardList } from "lucide-react";
import { Container } from "@/components/layout/container";
import { CartItemImage } from "@/components/cart-item-image";
import { useCart } from "@/store/use-cart";
import { useApp } from "@/context/app-context";
import { CITIES } from "@/data/db";
import { productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
import { checkoutMessage } from "@/lib/checkout-message";
import { whatsappLink } from "@/lib/whatsapp-messages";
const copy={
 es:{title:"Finalizar compra",back:"Volver al carrito",details:"Datos de contacto y entrega",intro:"Completa tus datos para identificar tu solicitud. Podrás revisar el mensaje y enviarlo desde WhatsApp.",name:"Nombre completo",phone:"Teléfono de contacto",city:"Ciudad",district:"Barrio",address:"Dirección o punto de referencia",notes:"Detalles adicionales (opcional)",select:"Selecciona una ciudad",summary:"Resumen del pedido",send:"Enviar pedido",ready:"Mensaje preparado. Confirma el envío en WhatsApp.",empty:"Tu carrito está vacío.",unit:"Precio unitario",total:"Total estimado"},
 en:{title:"Checkout",back:"Back to cart",details:"Contact and delivery details",intro:"Enter your details to identify your request. You can review and send the message in WhatsApp.",name:"Full name",phone:"Contact phone",city:"City",district:"Neighborhood",address:"Address or landmark",notes:"Additional details (optional)",select:"Select a city",summary:"Order summary",send:"Send order",ready:"Message prepared. Confirm sending in WhatsApp.",empty:"Your cart is empty.",unit:"Unit price",total:"Estimated total"},
 fr:{title:"Finaliser la commande",back:"Retour au panier",details:"Coordonnées et livraison",intro:"Renseignez vos coordonnées pour identifier votre demande. Vous pourrez vérifier et envoyer le message sur WhatsApp.",name:"Nom complet",phone:"Téléphone de contact",city:"Ville",district:"Quartier",address:"Adresse ou point de repère",notes:"Détails supplémentaires (facultatif)",select:"Sélectionnez une ville",summary:"Résumé de la commande",send:"Envoyer la commande",ready:"Message préparé. Confirmez l’envoi sur WhatsApp.",empty:"Votre panier est vide.",unit:"Prix unitaire",total:"Total estimé"}
};
export function CheckoutForm(){
 const {items,clearCart}=useCart();const {lang,currency}=useApp();const t=copy[lang==="fr"?"fr":lang==="en"?"en":"es"];
 const [preparedLink,setPreparedLink]=useState("");
 const [completed,setCompleted]=useState(false);
 const confirmCopy=lang==="fr"?{button:"J’ai envoyé la commande",done:"Panier vidé",note:"Confirmez ici après avoir envoyé le message sur WhatsApp."}:lang==="en"?{button:"I sent the order",done:"Cart cleared",note:"Confirm here after sending the message on WhatsApp."}:{button:"Ya envié el pedido",done:"Carrito vaciado",note:"Confirma aquí después de enviar el mensaje en WhatsApp."};
 const total=items.reduce((n,i)=>n+productPrice(i,currency)*i.quantity,0);
 const field="mt-2 h-11 w-full rounded-lg border bg-background px-3 font-normal";
 if(completed)return <Container className="py-12"><h1 className="text-3xl font-bold">{confirmCopy.done}</h1><Link href="/tiendas" className="mt-4 inline-block underline">{lang==="fr"?"Explorer les boutiques":lang==="en"?"Explore stores":"Explorar tiendas"}</Link></Container>;
 if(!items.length)return <Container className="py-12"><h1 className="text-3xl font-bold">{t.title}</h1><p className="mt-4">{t.empty}</p><Link href="/carrito" className="mt-4 inline-block underline">{t.back}</Link></Container>;
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const f=new FormData(e.currentTarget);
  const customer={name:String(f.get("name")||"").trim(),phone:String(f.get("phone")||"").trim(),city:String(f.get("city")||""),district:String(f.get("district")||"").trim(),address:String(f.get("address")||"").trim(),notes:String(f.get("notes")||"").trim()};
  if(!customer.name||!customer.phone||!customer.city||!customer.district||!customer.address)return;
  const message=checkoutMessage(items[0].restaurantName,items.map(i=>({name:i.name,quantity:i.quantity,unit:productPrice(i,currency)})),currency,lang,customer);
  const link=whatsappLink(message);setPreparedLink(link);window.open(link,"_blank","noopener,noreferrer");
 }
 return <Container className="py-8 sm:py-12">
 <Link href="/carrito" className="inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft size={16}/>{t.back}</Link>
 <h1 className="mt-4 font-display text-4xl font-bold">{t.title}</h1><p className="mt-2 max-w-2xl text-muted-foreground">{t.intro}</p>
 <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
 <form onChange={()=>setPreparedLink("")} onSubmit={submit} className="space-y-4 rounded-2xl border bg-card p-5 sm:p-7">
 <h2 className="text-xl font-bold">{t.details}</h2>
 {([["name",t.name,"text"],["phone",t.phone,"tel"]] as const).map(([name,label,type])=><label key={name} className="block text-sm font-semibold">{label}<input required name={name} type={type} maxLength={100} autoComplete={name==="name"?"name":"tel"} className={field}/></label>)}
 <label className="block text-sm font-semibold">{t.city}<input required name="city" list="checkout-cities" maxLength={100} autoComplete="address-level2" className={field}/><datalist id="checkout-cities">{CITIES.map(c=><option key={c.code} value={c.label}/>)}</datalist></label>
 <label className="block text-sm font-semibold">{t.district}<input required name="district" maxLength={100} className={field}/></label>
 <label className="block text-sm font-semibold">{t.address}<input required name="address" maxLength={200} autoComplete="street-address" className={field}/></label>
 <label className="block text-sm font-semibold">{t.notes}<textarea name="notes" maxLength={500} rows={3} className={field+" h-auto py-3"}/></label>
 <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground"><MessageCircle size={18}/>{t.send}</button>
 {preparedLink&&<div role="status" className="space-y-3 rounded-xl border p-4 text-sm"><p>{t.ready} <a href={preparedLink} target="_blank" rel="noreferrer" className="font-semibold underline">WhatsApp ↗</a></p><p className="text-muted-foreground">{confirmCopy.note}</p><button type="button" onClick={()=>{clearCart();setPreparedLink("");setCompleted(true)}} className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">{confirmCopy.button}</button></div>}
 </form>
 <aside className="rounded-2xl border bg-card p-5"><h2 className="flex items-center gap-2 text-xl font-bold"><ClipboardList size={19}/>{t.summary}</h2><p className="mt-2 text-sm text-muted-foreground">{items[0].restaurantName}</p>
 <div className="mt-4 divide-y">{items.map(i=><div key={i.id} className="flex items-center gap-3 py-3"><CartItemImage item={i}/><div className="min-w-0 flex-1"><p className="font-semibold">{i.name}</p><p className="text-sm text-muted-foreground">{i.quantity} × {formatAmount(productPrice(i,currency),currency)}</p></div></div>)}</div>
 <div className="mt-3 flex justify-between gap-3 border-t pt-4 font-bold"><span>{t.total}</span><span>{formatAmount(total,currency)}</span></div></aside>
 </div></Container>
}
