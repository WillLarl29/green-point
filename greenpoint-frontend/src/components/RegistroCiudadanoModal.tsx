"use client";

import { useState } from "react";
import Modal from "./Modal";

const MATERIALES_FRECUENTES = ["Plástico", "Cartón", "Vidrio", "Electrónicos"];

export default function RegistroCiudadanoModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess?: (nombre: string) => void;
}) {
  const [enviado, setEnviado] = useState(false);
  const [nombre, setNombre] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnviado(true);
    onSuccess?.(nombre || "Ciudadano");
  }

  return (
    <Modal title="Registrarme como Ciudadano" onClose={onClose}>
      {enviado ? (
        <p className="text-sm text-green-700 dark:text-green-400">
          ¡Gracias por registrarte! (simulado) Pronto podrás coordinar el
          recojo de tus materiales desde aquí.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Nombre o Alias
            </label>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Número de WhatsApp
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
              ¿Qué sueles reciclar?
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {MATERIALES_FRECUENTES.map((m) => (
                <label
                  key={m}
                  className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <input
                    type="checkbox"
                    className="accent-emerald-600"
                  />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Registrarme
          </button>
        </form>
      )}
    </Modal>
  );
}
