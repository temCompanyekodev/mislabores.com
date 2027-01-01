// src/components/map-view-wrapper.tsx
"use client";

import dynamic from "next/dynamic";

const MapView = dynamic(() => import("@/components/map-view"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full rounded-2xl bg-muted animate-pulse flex flex-col items-center justify-center">
      <span className="text-sm font-medium text-muted-foreground">Cargando mapa interactivo...</span>
    </div>
  ),
});

export default MapView;