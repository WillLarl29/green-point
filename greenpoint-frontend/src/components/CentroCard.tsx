import { MATERIALES, PLAN_INFO } from "@/lib/constants";
import type { CentroConDistancia } from "@/lib/types";

function materialLabel(value: string) {
  return MATERIALES.find((m) => m.value === value)?.label ?? value;
}

export default function CentroCard({
  centro,
  selected,
  onSelect,
}: {
  centro: CentroConDistancia;
  selected: boolean;
  onSelect: (centro: CentroConDistancia) => void;
}) {
  const plan = PLAN_INFO[centro.plan];

  return (
    <button
      type="button"
      onClick={() => onSelect(centro)}
      className={`block w-full rounded-xl border bg-white p-4 text-left transition hover:border-green-400 hover:shadow-sm dark:bg-zinc-900 ${
        selected
          ? "border-green-500 ring-1 ring-green-500 dark:border-green-500"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
          {centro.nombre}
        </h3>
        {plan.label && (
          <span className="whitespace-nowrap rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-950 dark:text-green-400">
            {plan.emoji} {plan.label}
          </span>
        )}
      </div>

      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        {centro.materiales.map(materialLabel).join(" · ")}
      </p>

      <div className="mt-2 flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
        <span>🕒 {centro.horario}</span>
        {centro.distanciaKm !== null && (
          <span>📍 {centro.distanciaKm} km</span>
        )}
      </div>
    </button>
  );
}
