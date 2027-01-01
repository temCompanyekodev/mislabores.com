import { sectionMetadata } from "@/lib/section-seo";
import type { Metadata } from "next";
import { Marketplace } from "@/components/marketplace";
export default function Page(){return <Marketplace/>}

export async function generateMetadata(){return sectionMetadata("shops","/tiendas")}
