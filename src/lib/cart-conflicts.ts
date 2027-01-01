export function cartConflictText(){
 const lang=typeof document==="undefined"?"es":new URLSearchParams(window.location.search).get("lang") || document.documentElement.lang;
 if(lang==="fr")return {sector:"Votre panier contient une commande d’un autre secteur. Continuer effacera ce panier. Les commandes ne sont pas enregistrées sur la plateforme et sont envoyées via WhatsApp. Continuer ?",business:(name:string)=>"Votre panier est associé à "+name+". Terminez cette commande ou videz le panier avant de commander ailleurs."};
 if(lang==="en")return {sector:"Your cart contains an order from another sector. Continuing will clear it. Orders are not stored on the platform and are sent through WhatsApp. Continue?",business:(name:string)=>"Your cart belongs to "+name+". Complete that order or empty the cart before ordering from another business."};
 return {sector:"El carrito contiene un pedido de otro sector. Si continúas, se borrará para iniciar este pedido. Los pedidos no se guardan en la plataforma y se envían por WhatsApp. ¿Deseas continuar?",business:(name:string)=>"Tu carrito pertenece a "+name+". Finaliza ese pedido desde el carrito o vacíalo antes de comprar en otro negocio."};
}
