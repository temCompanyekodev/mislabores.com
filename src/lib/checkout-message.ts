import { localeOf } from "@/lib/seo";
import { formatAmount } from "@/lib/format";
type Customer={name:string;phone:string;city:string;district:string;address:string;notes:string};
type Line={name:string;quantity:number;unit:number};
export function checkoutMessage(business:string,lines:Line[],currency:string,language:string,c:Customer){
 const lang=localeOf(language);
 const w=lang==="fr"?{hello:"Bonjour",customer:"Coordonnées du client",fields:["Nom","Téléphone","Ville","Quartier","Adresse","Détails complémentaires"],order:"Commande souhaitée",total:"Total estimé",end:"Pourriez-vous confirmer la disponibilité et les prochaines étapes ? Merci."}:lang==="en"?{hello:"Hello",customer:"Customer details",fields:["Name","Phone","City","Neighborhood","Address","Additional details"],order:"Requested order",total:"Estimated total",end:"Could you please confirm availability and the next steps? Thank you."}:{hello:"Hola",customer:"Datos del cliente",fields:["Nombre","Teléfono","Ciudad","Barrio","Dirección","Detalles adicionales"],order:"Pedido solicitado",total:"Total estimado",end:"¿Podrían confirmar la disponibilidad y los siguientes pasos? Gracias."};
 const values=[c.name,c.phone,c.city,c.district,c.address,c.notes];
 const total=lines.reduce((n,i)=>n+i.unit*i.quantity,0);
 return [w.hello+" "+business+",","",w.customer+":",...values.map((v,i)=>v?w.fields[i]+": "+v:"").filter(Boolean),"",w.order+":",...lines.map(i=>"• "+i.quantity+" × "+i.name+" — "+formatAmount(i.unit*i.quantity,currency)),"",w.total+": "+formatAmount(total,currency),"",w.end].join("\n");
}
