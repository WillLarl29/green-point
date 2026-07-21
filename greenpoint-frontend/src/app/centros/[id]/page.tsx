import Link from "next/link";
import { notFound } from "next/navigation";
import { API_URL_SERVER } from "@/lib/api";
import { MATERIALES, PLAN_INFO } from "@/lib/constants";
import type { CentroConDistancia } from "@/lib/types";

function materialLabel(value: string) {
  return MATERIALES.find((m) => m.value === value)?.label ?? value;
}

export default async function CentroDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`${API_URL_SERVER}/api/centros/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    notFound();
  }

  const { centro }: { centro: CentroConDistancia } = await res.json();
  const materiales = centro.materiales;
  const plan = PLAN_INFO[centro.plan];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${centro.lat},${centro.lng}`;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="mb-6 inline-block text-sm text-green-700 hover:underline dark:text-green-400"
        >
          ← Volver a la búsqueda
        </Link>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-start justify-between gap-2">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {centro.nombre}
            </h1>
            {plan.label && (
              <span className="whitespace-nowrap rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-950 dark:text-green-400">
                {plan.emoji} {plan.label}
              </span>
            )}
          </div>

          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                Materiales que recibe
              </dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-50">
                {materiales.map(materialLabel).join(", ")}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                Horario
              </dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-50">
                🕒 {centro.horario}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                Contacto
              </dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-50">
                📞 {centro.contacto}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                Ubicación
              </dt>
              <dd className="mt-1">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 hover:underline dark:text-green-400"
                >
                  Ver en Google Maps →
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </main>
    </div>
  );
}
