import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";
import { localeOf } from "@/lib/seo";
export default getRequestConfig(async()=>{
 const h=await headers();const c=await cookies();
 const locale=localeOf(h.get("x-site-locale") || c.get("NEXT_LOCALE")?.value);
 return {locale,messages:(await import(`../messages/${locale}.json`)).default};
});
