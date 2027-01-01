// src/components/business-detail-content.tsx
import { notFound } from "next/navigation";
import { BUSINESSES } from "@/data/db";
import { BusinessTabs } from "@/components/ui/business-tabs";
import MapViewDetail from "@/components/map-view-detail-wrapper";
// ... (todos los imports que usa la página actual)

export async function BusinessDetailContent({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const business = BUSINESSES.find((b) => b.slug === slug);

  if (!business) {
    notFound();
  }

  // ... (aquí va TODO el JSX de tu página actual, desde el breadcrumb hasta el final)
  return (
    <main className="flex-1 bg-background pb-20 pt-6">
      {/* ... tu JSX actual ... */}
    </main>
  );
}