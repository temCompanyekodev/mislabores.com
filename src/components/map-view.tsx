// src/components/map-view.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { Business } from "@/lib/types";

// Icono de marcador personalizado (global, reutilizable)
const createIcon = (name: string) =>
  L.divIcon({
    className: "custom-leaflet-icon",
    html: `
      <div style="
        background: white;
        color: #0f172a;
        padding: 6px 12px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 700;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border: 2px solid hsl(var(--primary));
        display: flex;
        align-items: center;
        gap: 6px;
        font-family: system-ui, sans-serif;
      ">
        <span style="color: hsl(var(--primary));">★</span>
        <span>${name}</span>
      </div>
    `,
    iconSize: [100, 30],
    iconAnchor: [50, 15],
  });

interface MapViewProps {
  businesses: Business[];
  selectedCity: string;
  className?: string;
}

export default function MapView({ businesses, selectedCity, className }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const [ready, setReady] = useState(false);

  // 1. Inicializar el mapa UNA sola vez
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [1.78, 10.15],
      zoom: 8,
      scrollWheelZoom: true,
      dragging: true,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    markersRef.current = layerGroup;

    // Cuando el contenedor tiene tamaño, forzamos el cálculo
    const t1 = setTimeout(() => map.invalidateSize(), 100);
    const t2 = setTimeout(() => map.invalidateSize(), 400);

    setReady(true);

    // CLEANUP: destruir el mapa al desmontar
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      try {
        map.off();
        map.remove();
      } catch {
        // ya estaba destruido
      }
      mapRef.current = null;
      markersRef.current = null;
    };
  }, []);

  // 2. Actualizar marcadores cuando cambian los negocios
  useEffect(() => {
    if (!ready || !mapRef.current || !markersRef.current) return;

    const map = mapRef.current;
    const layerGroup = markersRef.current;

    // Limpiar marcadores anteriores
    layerGroup.clearLayers();

    // Añadir nuevos marcadores
    businesses.forEach((biz) => {
      const marker = L.marker([biz.coords.lat, biz.coords.lng], {
        icon: createIcon(biz.name.split(" ")[0]),
      });

      const popupHtml = `
        <div style="min-width: 200px; font-family: system-ui, sans-serif;">
          <img src="${biz.cover}" alt="${biz.name}" style="width: 100%; height: 96px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;" />
          <strong style="display: block; font-size: 14px; color: #0f172a;">${biz.name}</strong>
          <span style="font-size: 12px; color: #64748b;">${biz.city}</span>
          <a href="/negocios/${biz.slug}" style="display: block; text-align: center; background: hsl(var(--primary)); color: white; font-size: 12px; padding: 8px; border-radius: 8px; margin-top: 8px; text-decoration: none; font-weight: 600;">
            Ver Ficha
          </a>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.addTo(layerGroup);
    });

    // 3. Ajustar vista: si hay ciudad seleccionada → flyTo; si no → fitBounds
    if (businesses.length > 0) {
      if (selectedCity !== "todas") {
        const { lat, lng } = businesses[0].coords;
        map.flyTo([lat, lng], 13, { duration: 1 });
      } else {
        const bounds = L.latLngBounds(businesses.map((b) => [b.coords.lat, b.coords.lng]));
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
      }
    }
  }, [businesses, selectedCity, ready]);

  return (
    <div
      ref={containerRef}
      className={className || "h-full w-full min-h-[400px] rounded-2xl overflow-hidden border border-border shadow-sm z-0"}
      style={{ minHeight: "400px" }}
    />
  );
}