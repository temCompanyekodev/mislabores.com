"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/use-cart";
import { useApp } from "@/context/app-context";
import { productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";
import { Container } from "@/components/layout/container";
import { CartItemImage } from "@/components/cart-item-image";
export function ShoppingCartPage(){
 const ui=useTranslations("MarketUI");const {lang,currency}=useApp();
 const t=lang==="fr"?{finish:"Finaliser la commande",clear:"Vider le panier",remove:"Supprimer",less:"Réduire",more:"Augmenter",unit:"Prix unitaire",confirm:"Vider le panier ?",hint:"Vous renseignerez vos coordonnées à l’étape suivante."}:lang==="en"?{finish:"Checkout",clear:"Empty cart",remove:"Remove",less:"Decrease",more:"Increase",unit:"Unit price",confirm:"Empty the cart?",hint:"Enter your contact details in the next step."}:{finish:"Finalizar compra",clear:"Vaciar carrito",remove:"Eliminar",less:"Reducir",more:"Aumentar",unit:"Precio unitario",confirm:"¿Vaciar el carrito?",hint:"En el siguiente paso completarás tus datos de contacto."};
 const {items,addItem,decreaseQuantity,removeItem,clearCart}=useCart();
 const total=items.reduce((n,i)=>n+productPrice(i,currency)*i.quantity,0);
 return <Container className="py-8 sm:py-12">
 <div className="mb-6 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-muted"><ShoppingBag size={22}/></span><h1 className="font-display text-4xl font-bold">{ui("cart")}</h1></div>
 {!items.length?<div className="rounded-2xl border bg-card p-8"><p>{ui("emptyCart")}</p><Link href="/tiendas" className="mt-4 inline-block underline">{ui("exploreShops")}</Link></div>:
 <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
 <section className="overflow-hidden rounded-2xl border bg-card">
 <div className="border-b px-5 py-4"><p className="text-xs uppercase tracking-widest text-muted-foreground">{ui("summary")}</p><h2 className="mt-1 text-xl font-bold">{items[0].restaurantName}</h2></div>
 <div className="divide-y px-4 sm:px-5">{items.map(i=><article key={i.id} className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap">
 <CartItemImage item={i}/>
 <div className="min-w-0 flex-1"><h3 className="font-semibold">{i.name}</h3><p className="mt-1 text-xs text-muted-foreground">{t.unit}</p><p className="font-medium">{formatAmount(productPrice(i,currency),currency)}</p></div>
 <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:flex-col sm:items-end">
 <div className="flex items-center gap-2 rounded-full border p-1"><button onClick={()=>decreaseQuantity(i.id)} aria-label={t.less} className="rounded-full p-2 hover:bg-muted"><Minus size={15}/></button><span className="min-w-5 text-center text-sm font-semibold">{i.quantity}</span><button onClick={()=>addItem(i,{slug:i.restaurantSlug,name:i.restaurantName,whatsapp:i.restaurantWhatsapp})} aria-label={t.more} className="rounded-full p-2 hover:bg-muted"><Plus size={15}/></button></div>
 <button onClick={()=>removeItem(i.id)} aria-label={t.remove} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"><Trash2 size={14}/>{t.remove}</button>
 </div><p className="w-full text-right font-bold sm:hidden">{formatAmount(productPrice(i,currency)*i.quantity,currency)}</p>
 </article>)}</div>
 <button onClick={()=>{if(window.confirm(t.confirm))clearCart()}} className="m-5 text-sm text-muted-foreground underline">{t.clear}</button>
 </section>
 <aside className="rounded-2xl border bg-card p-5 shadow-sm"><h2 className="text-xl font-bold">{ui("summary")}</h2>
 <div className="my-5 flex justify-between gap-3 border-t pt-4 text-lg font-bold"><span>{t.unit==="Precio unitario"?"Total estimado":lang==="fr"?"Total estimé":"Estimated total"}</span><span>{formatAmount(total,currency)}</span></div>
 <Link href="/carrito/finalizar" className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground">{t.finish}<ArrowRight size={18}/></Link>
 <p className="mt-3 text-sm text-muted-foreground">{t.hint}</p></aside>
 </div>}
 </Container>
}
