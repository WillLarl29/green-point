import { MATERIALES, PLAN_INFO } from "@/lib/constants";
import type { CentroConDistancia } from "@/lib/types";

function materialLabel(value: string) {
  return MATERIALES.find((m) => m.value === value)?.label ?? value;
}

function whatsappUrl(contacto: string) {
  const soloDigitos = contacto.replace(/\D/g, "");
  return `https://wa.me/${soloDigitos}`;
}

export default function CentroDetailPanel({
  centro,
}: {
  centro: CentroConDistancia;
}) {
  const plan = PLAN_INFO[centro.plan];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${centro.lat},${centro.lng}`;

  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
          {centro.nombre}
        </h2>
        {plan.label && (
          <span className="whitespace-nowrap rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-950 dark:text-green-400">
            {plan.emoji} {plan.label}
          </span>
        )}
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-zinc-500 dark:text-zinc-400">
            Materiales que recibe
          </dt>
          <dd className="mt-0.5 text-zinc-900 dark:text-zinc-50">
            {centro.materiales.map(materialLabel).join(", ")}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500 dark:text-zinc-400">
            Horario
          </dt>
          <dd className="mt-0.5 text-zinc-900 dark:text-zinc-50">
            🕒 {centro.horario}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500 dark:text-zinc-400">
            Contacto
          </dt>
          <dd className="mt-0.5 text-zinc-900 dark:text-zinc-50">
            📞 {centro.contacto}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500 dark:text-zinc-400">
            Ubicación
          </dt>
          <dd className="mt-0.5">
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

      <a
        href={whatsappUrl(centro.contacto)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
      >
        💬 Coordinar recojo vía WhatsApp
      </a>
    </div>
  );
}
