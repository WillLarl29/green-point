"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MATERIALES } from "@/lib/constants";
import { API_URL } from "@/lib/api";
import { isOpenNow } from "@/lib/openStatus";
import type { CentroConDistancia } from "@/lib/types";
import CentroCard from "@/components/CentroCard";
import CentroDetailPanel from "@/components/CentroDetailPanel";

const CentrosMap = dynamic(() => import("@/components/CentrosMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
      Cargando mapa...
    </div>
  ),
});

export default function Home() {
  const [material, setMaterial] = useState<string>("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [locStatus, setLocStatus] = useState<
    "idle" | "loading" | "granted" | "denied"
  >("idle");
  const [centros, setCentros] = useState<CentroConDistancia[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCentro, setSelectedCentro] =
    useState<CentroConDistancia | null>(null);
  const [soloAbiertos, setSoloAbiertos] = useState(false);

  function pedirUbicacion() {
    if (!navigator.geolocation) {
      setLocStatus("denied");
      return;
    }
    setLocStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocStatus("granted");
      },
      () => setLocStatus("denied")
    );
  }

  useEffect(() => {
    const params = new URLSearchParams();
    if (material) params.set("material", material);
    if (coords) {
      params.set("lat", String(coords.lat));
      params.set("lng", String(coords.lng));
    }

    setLoading(true);
    fetch(`${API_URL}/api/centros?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => setCentros(data.centros ?? []))
      .finally(() => setLoading(false));
  }, [material, coords]);

  const centrosVisibles = soloAbiertos
    ? centros.filter((c) => isOpenNow(c.horario))
    : centros;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <main className="min-w-0">
          <header className="mb-8 text-center lg:text-left">
            <p className="text-zinc-600 dark:text-zinc-400">
              Encuentra dónde reciclar cerca de ti en San Juan de Lurigancho.
            </p>
          </header>

          <section className="mb-6 space-y-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                ¿Qué material quieres reciclar?
              </label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
              >
                <option value="">Todos los materiales</option>
                {MATERIALES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
              Mostrar solo centros abiertos ahora
              <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
                <input
                  type="checkbox"
                  checked={soloAbiertos}
                  onChange={(e) => setSoloAbiertos(e.target.checked)}
                  className="peer sr-only"
                />
                <span className="absolute inset-0 rounded-full bg-zinc-300 transition peer-checked:bg-emerald-600 dark:bg-zinc-700" />
                <span className="absolute left-0.5 h-5 w-5 rounded-full bg-white transition peer-checked:translate-x-5" />
              </span>
            </label>

            <button
              onClick={pedirUbicacion}
              className="w-full rounded-lg border border-green-600 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-950"
            >
              {locStatus === "granted"
                ? "📍 Ordenando por cercanía"
                : locStatus === "loading"
                  ? "Obteniendo ubicación..."
                  : "📍 Usar mi ubicación para ordenar por cercanía"}
            </button>
            {locStatus === "denied" && (
              <p className="text-sm text-red-600 dark:text-red-400">
                No se pudo obtener tu ubicación. Puedes seguir buscando sin
                ordenar por cercanía.
              </p>
            )}
          </section>

          <section className="space-y-3">
            {loading ? (
              <p className="text-center text-zinc-500">Buscando centros...</p>
            ) : centrosVisibles.length === 0 ? (
              <p className="text-center text-zinc-500">
                {soloAbiertos
                  ? "Ningún centro está abierto en este momento con ese filtro."
                  : "No encontramos centros para este material todavía."}
              </p>
            ) : (
              centrosVisibles.map((c) => (
                <CentroCard
                  key={c.id}
                  centro={c}
                  selected={c.id === selectedCentro?.id}
                  onSelect={setSelectedCentro}
                />
              ))
            )}
          </section>
        </main>

        <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-20">
          <div className="h-[50vh] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <CentrosMap
              centros={centrosVisibles}
              userCoords={coords}
              selectedCentro={selectedCentro}
              onSelectCentro={setSelectedCentro}
            />
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            {selectedCentro ? (
              <CentroDetailPanel centro={selectedCentro} />
            ) : (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Selecciona un centro de la lista o del mapa para ver el
                detalle.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
