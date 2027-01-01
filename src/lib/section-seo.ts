import { getLocale } from "next-intl/server";
import { localeOf, pageMetadata } from "@/lib/seo";
const sections={
 shops:{es:["Tiendas locales","Explora tiendas y productos de Guinea Ecuatorial."],en:["Local stores","Explore stores and products in Equatorial Guinea."],fr:["Boutiques locales","Découvrez les boutiques et produits de Guinée équatoriale."]},
 explore:{es:["Explorar negocios","Encuentra negocios locales por ciudad y sector."],en:["Explore businesses","Find local businesses by city and sector."],fr:["Explorer les commerces","Trouvez des commerces locaux par ville et secteur."]},
 map:{es:["Mapa de negocios","Localiza negocios en el mapa de Guinea Ecuatorial."],en:["Business map","Find businesses on the map of Equatorial Guinea."],fr:["Carte des commerces","Localisez les commerces sur la carte de Guinée équatoriale."]},
 blog:{es:["Blog","Guías y novedades de negocios locales."],en:["Blog","Guides and news about local businesses."],fr:["Blog","Guides et actualités des commerces locaux."]},
 register:{es:["Registra tu negocio","Presenta tu negocio en Mis Labores."],en:["Register your business","List your business on Mis Labores."],fr:["Inscrivez votre activité","Présentez votre activité sur Mis Labores."]},
 cart:{es:["Carrito","Revisa tu pedido."],en:["Cart","Review your order."],fr:["Panier","Vérifiez votre commande."]}
};
export async function sectionMetadata(section:keyof typeof sections,path:string){
 const lang=localeOf(await getLocale());const [title,description]=sections[section][lang];
 return {...pageMetadata({path,lang,title:title+" | Mis Labores",description,image:"/mis-labores-mark.svg"}),...(section==="cart"?{robots:{index:false,follow:true}}:{})};
}
