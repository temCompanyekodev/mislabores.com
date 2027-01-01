import { PLATFORM_WHATSAPP } from "@/lib/whatsapp-contact";
import { formatAmount } from "@/lib/format";
import { localeOf, type SiteLocale } from "@/lib/seo";
type Line={name:string;quantity:number;unit:number};
const words={
 es:{hello:"Hola",order:"Me gustaría realizar el siguiente pedido",total:"Total estimado",confirm:"¿Podrían confirmar la disponibilidad y los siguientes pasos? Gracias.",service:"Me gustaría solicitar una cita",date:"Fecha",time:"Hora",duration:"Duración",price:"Precio",name:"Nombre",phone:"Teléfono",notes:"Notas",share:"Te comparto este producto"},
 en:{hello:"Hello",order:"I would like to place the following order",total:"Estimated total",confirm:"Could you please confirm availability and the next steps? Thank you.",service:"I would like to request an appointment",date:"Date",time:"Time",duration:"Duration",price:"Price",name:"Name",phone:"Phone",notes:"Notes",share:"Sharing this product"},
 fr:{hello:"Bonjour",order:"Je souhaite passer la commande suivante",total:"Total estimé",confirm:"Pourriez-vous confirmer la disponibilité et les prochaines étapes ? Merci.",service:"Je souhaite demander un rendez-vous",date:"Date",time:"Heure",duration:"Durée",price:"Prix",name:"Nom",phone:"Téléphone",notes:"Notes",share:"Je vous partage ce produit"}
};
export function orderMessage(business:string,lines:Line[],currency:string,language:string){
 const w=words[localeOf(language)];const total=lines.reduce((n,i)=>n+i.unit*i.quantity,0);
 return [w.hello+" "+business+",","",w.order+":",...lines.map(i=>"• "+i.quantity+" × "+i.name+" — "+formatAmount(i.unit*i.quantity,currency)),"",w.total+": "+formatAmount(total,currency),"",w.confirm].join("\n");
}
export function serviceMessage(input:{business:string;service:string;date:string;time:string;duration:number;price:number;currency:string;lang:string;name?:string;phone?:string;notes?:string}){
 const w=words[localeOf(input.lang)];
 return [w.hello+" "+input.business+",","",w.service+":","• "+input.service,"• "+w.date+": "+input.date,"• "+w.time+": "+input.time,"• "+w.duration+": "+input.duration+" min","• "+w.price+": "+formatAmount(input.price,input.currency),...(input.name?["• "+w.name+": "+input.name]:[]),...(input.phone?["• "+w.phone+": "+input.phone]:[]),...(input.notes?["• "+w.notes+": "+input.notes]:[]),"",w.confirm].join("\n");
}
export function shareProductMessage(name:string,url:string,lang:string){
 return words[localeOf(lang)].share+": "+name+"\n"+url;
}
export function whatsappLink(message:string,phone=PLATFORM_WHATSAPP){
 return "https://wa.me/"+phone.replace(/\D/g,"")+"?text="+encodeURIComponent(message);
}
