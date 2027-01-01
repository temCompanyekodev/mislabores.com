import { NextRequest, NextResponse } from "next/server";
export function proxy(request:NextRequest){
 const lang=request.nextUrl.searchParams.get("lang");
 if(lang!=="es"&&lang!=="en"&&lang!=="fr")return NextResponse.next();
 const headers=new Headers(request.headers);headers.set("x-site-locale",lang);
 const response=NextResponse.next({request:{headers}});
 response.cookies.set("NEXT_LOCALE",lang,{path:"/",maxAge:31536000,sameSite:"lax"});
 return response;
}
export const config={matcher:["/((?!_next|.*\\..*).*)"]};
