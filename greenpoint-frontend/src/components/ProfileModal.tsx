"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function ProfileModal({
  nombre,
  onClose,
}: {
  nombre: string;
  onClose: () => void;
}) {
  const [nombreEditado, setNombreEditado] = useState(nombre);
  const [whatsapp, setWhatsapp] = useState("+51 9XX XXX XXX");
  const [distrito, setDistrito] = useState("San Juan de Lurigancho");
  const [guardado, setGuardado] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setGuardado(true);
  }

  return (
    <Modal title="Mi Perfil" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Nombre
          </label>
          <input
            type="text"
            value={nombreEditado}
            onChange={(e) => {
              setNombreEditado(e.target.value);
              setGuardado(false);
            }}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Correo electrónico
          </label>
          <input
            type="email"
            disabled
            value={`${nombre.toLowerCase().replace(/\s+/g, ".")}@correo.com`}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-400"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Número de WhatsApp
          </label>
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => {
              setWhatsapp(e.target.value);
              setGuardado(false);
            }}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Distrito
          </label>
          <input
            type="text"
            value={distrito}
            onChange={(e) => {
              setDistrito(e.target.value);
              setGuardado(false);
            }}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
          />
        </div>

        <div>
          <span className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Tipo de cuenta
          </span>
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
            Ciudadano
          </span>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Guardar cambios
        </button>
        {guardado && (
          <p className="text-center text-sm text-green-700 dark:text-green-400">
            Cambios guardados (simulado).
          </p>
        )}
      </form>
    </Modal>
  );
}
