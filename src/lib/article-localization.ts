import type { Article } from "@/data/articles";
import { localeOf } from "@/lib/seo";
type Translation={title:string;excerpt:string;body:string;meta:string};
const translations:Record<string,Partial<Record<"en"|"fr",Translation>>> = {
  "descubrir-tiendas-locales": {
    "en": {
      "title": "How to discover local stores in Equatorial Guinea",
      "excerpt": "A guide to browsing catalogs and contacting nearby shops.",
      "body": "Explore stores in your city by opening Stores, selecting a city and browsing each catalog.\n\nWhen you find a product, share its link or prepare an order on WhatsApp. Confirm the price and availability with the shop before purchasing.",
      "meta": "Discover how to browse local stores and products in Equatorial Guinea."
    },
    "fr": {
      "title": "Comment découvrir les boutiques locales en Guinée équatoriale",
      "excerpt": "Un guide pour consulter les catalogues et contacter les commerces proches.",
      "body": "Pour explorer les boutiques de votre ville, ouvrez Boutiques, sélectionnez une ville et consultez les catalogues.\n\nLorsque vous trouvez un produit, partagez son lien ou préparez une commande sur WhatsApp. Confirmez le prix et la disponibilité auprès de la boutique avant votre achat.",
      "meta": "Découvrez les boutiques et produits locaux de Guinée équatoriale."
    }
  },
  "elegir-una-carta-digital": {
    "en": {
      "title": "Explore digital restaurant menus",
      "excerpt": "Check dishes, prices and options before visiting a restaurant.",
      "body": "Digital menus let you browse a restaurant's dishes from your phone. Check photos and prices and ask on WhatsApp whether a dish is available.\n\nSave the restaurant link to consult its menu again whenever you need it.",
      "meta": "Browse digital menus from local restaurants."
    },
    "fr": {
      "title": "Explorez les cartes numériques des restaurants",
      "excerpt": "Consultez les plats, les prix et les options avant votre visite.",
      "body": "Les cartes numériques permettent de découvrir les plats d’un restaurant depuis votre téléphone. Consultez les photos et les prix et demandez sur WhatsApp si un plat est disponible.\n\nConservez le lien du restaurant pour consulter sa carte à nouveau.",
      "meta": "Consultez les cartes numériques des restaurants locaux."
    }
  }
};
export function localizeArticle(a:Article,language:string):Article {
 const lang=localeOf(language);if(lang==="es")return a;
 return {...a,...translations[a.slug]?.[lang]};
}
