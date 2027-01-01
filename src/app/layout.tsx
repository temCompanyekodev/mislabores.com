// src/app/layout.tsx
import { getLocale } from "next-intl/server";
import { localeOf, pageMetadata, seoCopy } from "@/lib/seo";
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import localFont from "next/font/local";
import { LocaleShell } from "@/components/locale-shell";
import "./globals.css";

const inter = localFont({src:"./fonts/Geist-Regular.ttf",variable:"--font-inter",display:"swap"});

export async function generateMetadata():Promise<Metadata>{
 const lang=localeOf(await getLocale());const copy=seoCopy[lang];
 return {...pageMetadata({path:"/",lang,title:copy.title,description:copy.description,image:"/mis-labores-mark.svg"}),icons:{icon:"/mis-labores-mark.svg"}};
}

// Esqueleto de carga mientras se resuelve el locale
function LayoutSkeleton() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="h-16 border-b border-border/40 bg-background/95" />
      <div className="flex-1 bg-background" />
      <div className="h-40 border-t border-border/40 bg-secondary/30" />
    </div>
  );
}

async function DynamicMetadataMarker() {
  await connection();
  return null;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Suspense fallback={null}><DynamicMetadataMarker /></Suspense>
        <Suspense fallback={<LayoutSkeleton />}>
          <LocaleShell>{children}</LocaleShell>
        </Suspense>
      </body>
    </html>
  );
}