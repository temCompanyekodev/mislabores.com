import { sectionMetadata } from "@/lib/section-seo";
import { BlogView } from "@/components/blog-view";
export default function Page(){return <BlogView/>}

export async function generateMetadata(){return sectionMetadata("blog","/blog")}
