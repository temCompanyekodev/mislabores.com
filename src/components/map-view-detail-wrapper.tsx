// src/components/map-view-detail-wrapper.tsx
"use client";

import dynamic from "next/dynamic";

const MapViewDetail = dynamic(() => import("@/components/map-view-detail"), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] w-full rounded-2xl bg-muted animate-pulse flex items-center justify-center border border-border/60">
      <span className="text-sm text-muted-foreground">Cargando mapa...</span>
    </div>
  ),
});

export default MapViewDetail;