"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import type { CentroConDistancia } from "@/lib/types";

// Centro aproximado de San Juan de Lurigancho, usado cuando aún no
// tenemos la ubicación del usuario.
const SJL_CENTER: [number, number] = [-11.9925, -76.9975];

function pinIcon(destacado: boolean, selected: boolean) {
  const size = selected ? 40 : 32;
  return L.divIcon({
    className: "",
    html: `<div style="
      display:flex;align-items:center;justify-content:center;
      width:${size}px;height:${size}px;border-radius:9999px 9999px 0 9999px;
      transform:rotate(45deg);
      background:${destacado ? "#16a34a" : "#ffffff"};
      border:${selected ? 3 : 2}px solid ${selected ? "#2563eb" : destacado ? "#16a34a" : "#71717a"};
      box-shadow:0 1px 4px rgba(0,0,0,0.4);
    "><span style="transform:rotate(-45deg);font-size:${selected ? 20 : 16}px;">♻️</span></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 2],
  });
}

function userIcon() {
  return L.divIcon({
    className: "",
    html: `<div style="
      width:16px;height:16px;border-radius:9999px;
      background:#2563eb;border:2px solid white;
      box-shadow:0 0 0 2px #2563eb55;
    "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

function MapController({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 0.8 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [center[0], center[1], zoom]);
  return null;
}

export default function CentrosMap({
  centros,
  userCoords,
  selectedCentro,
  onSelectCentro,
}: {
  centros: CentroConDistancia[];
  userCoords: { lat: number; lng: number } | null;
  selectedCentro: CentroConDistancia | null;
  onSelectCentro: (centro: CentroConDistancia) => void;
}) {
  const defaultCenter: [number, number] = userCoords
    ? [userCoords.lat, userCoords.lng]
    : SJL_CENTER;

  const focus: [number, number] = selectedCentro
    ? [selectedCentro.lat, selectedCentro.lng]
    : defaultCenter;
  const focusZoom = selectedCentro ? 16 : 13;

  return (
    <MapContainer
      center={defaultCenter}
      zoom={13}
      scrollWheelZoom
      className="h-full w-full"
    >
      <MapController center={focus} zoom={focusZoom} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {userCoords && (
        <Marker position={[userCoords.lat, userCoords.lng]} icon={userIcon()}>
          <Popup>Tu ubicación</Popup>
        </Marker>
      )}

      {centros.map((c) => (
        <Marker
          key={c.id}
          position={[c.lat, c.lng]}
          icon={pinIcon(c.plan !== "GRATIS", c.id === selectedCentro?.id)}
          eventHandlers={{ click: () => onSelectCentro(c) }}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">{c.nombre}</p>
              <p className="text-zinc-500">{c.horario}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
