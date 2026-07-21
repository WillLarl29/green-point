"use client";

import { useState } from "react";
import Modal from "./Modal";

const MATERIALES_FRECUENTES = [
  "Papel / Cartón",
  "Plástico",
  "Vidrio",
  "Electrónicos",
  "Metal",
  "Textiles",
];

export default function RegistroEmpresaGeneradoraModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess?: (nombre: string) => void;
}) {
  const [enviado, setEnviado] = useState(false);
  const [razonSocial, setRazonSocial] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnviado(true);
    onSuccess?.(razonSocial || "Empresa");
  }

  return (
    <Modal title="Registrarme como Empresa Generadora" onClose={onClose}>
      {enviado ? (
        <p className="text-sm text-green-700 dark:text-green-400">
          ¡Gracias por registrar tu empresa! (simulado) Pronto podrás coordinar
          la entrega de tus materiales reciclables con centros cercanos.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Para empresas, colegios o comercios que generan materiales
            reciclables y quieren donarlos o entregarlos a un centro formal.
          </p>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Razón Social / Nombre de la empresa
            </label>
            <input
              type="text"
              required
              value={razonSocial}
              onChange={(e) => setRazonSocial(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              RUC
            </label>
            <input
              type="text"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Persona de contacto
            </label>
            <input
              type="text"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              WhatsApp de contacto
            </label>
            <input
              type="tel"
              placeholder="+51 9XX XXX XXX"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Distrito
            </label>
            <input
              type="text"
              defaultValue="San Juan de Lurigancho"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <fieldset>
            <legend className="mb-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              ¿Qué materiales suele generar?
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {MATERIALES_FRECUENTES.map((m) => (
                <label
                  key={m}
                  className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <input type="checkbox" className="accent-emerald-600" />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Volumen aproximado
            </label>
            <select
              defaultValue=""
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option value="bajo">Bajo (menos de 50 kg/mes)</option>
              <option value="medio">Medio (50 - 200 kg/mes)</option>
              <option value="alto">Alto (más de 200 kg/mes)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Registrar empresa
          </button>
        </form>
      )}
    </Modal>
  );
}
