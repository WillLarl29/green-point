"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function RegistroEmpresaModal({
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
    onSuccess?.(razonSocial || "Centro de Acopio");
  }

  return (
    <Modal
      title="Registrarme como Centro de Acopio / Recolector"
      onClose={onClose}
    >
      {enviado ? (
        <p className="text-sm text-green-700 dark:text-green-400">
          Registro enviado (simulado). Nuestro equipo revisará tus datos antes
          de publicar tu centro en la plataforma.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Razón Social / Nombre de la Asociación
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
              RUC o Registro Municipal
            </label>
            <input
              type="text"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Dirección exacta
            </label>
            <input
              type="text"
              placeholder="Para ubicar tu pin en el mapa"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Capacidad de recojo
            </label>
            <select
              required
              defaultValue=""
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option value="movilidad">Tengo movilidad propia (recojo a domicilio)</option>
              <option value="local">Solo recibo en mi local</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Enviar registro
          </button>
        </form>
      )}
    </Modal>
  );
}
