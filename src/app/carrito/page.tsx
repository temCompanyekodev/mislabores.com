import { sectionMetadata } from "@/lib/section-seo";
import { ShoppingCartPage } from "@/components/shopping-cart-page";
export default function Page(){return <ShoppingCartPage/>}

export async function generateMetadata(){return sectionMetadata("cart","/carrito")}
