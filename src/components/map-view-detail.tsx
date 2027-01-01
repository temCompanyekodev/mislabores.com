// src/components/map-view-detail.tsx
"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const customIcon = L.divIcon({
  className: "custom-leaflet-icon",
  html: `<div style="background-color: #25D366; width: 28px; height: 28px; border-radius: 50%; border: 4px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3);"></div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export default function MapViewDetail({ 
  center, 
  name, 
  address 
}: { 
  center: [number, number]; 
  name: string; 
  address: string;
}) {
  return (
    <div className="h-[300px] w-full rounded-2xl overflow-hidden border border-border/60 shadow-sm z-0 relative">
      <MapContainer
        center={center}
        zoom={16}
        scrollWheelZoom={false}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
        />
        <Marker position={center} icon={customIcon}>
          <Popup>
            <div className="font-sans p-1">
              <strong className="block text-sm font-bold text-foreground">{name}</strong>
              <span className="text-xs text-muted-foreground">{address}</span>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}