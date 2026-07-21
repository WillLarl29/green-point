"use client";

import { useState } from "react";
import Modal from "./Modal";

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span className="absolute inset-0 rounded-full bg-zinc-300 transition peer-checked:bg-emerald-600 dark:bg-zinc-700" />
      <span className="absolute left-0.5 h-5 w-5 rounded-full bg-white transition peer-checked:translate-x-5" />
    </span>
  );
}

export default function SettingsModal({ onClose }: { onClose: () => void }) {
  const [notifWhatsapp, setNotifWhatsapp] = useState(true);
  const [notifEmail, setNotifEmail] = useState(false);
  const [guardado, setGuardado] = useState(false);
  const [confirmandoEliminar, setConfirmandoEliminar] = useState(false);

  function handleGuardar() {
    setGuardado(true);
  }

  return (
    <Modal title="Configuración" onClose={onClose}>
      <div className="space-y-4">
        <label className="flex items-center justify-between text-sm text-zinc-700 dark:text-zinc-300">
          Notificarme por WhatsApp cuando haya un match
          <Toggle
            checked={notifWhatsapp}
            onChange={(v) => {
              setNotifWhatsapp(v);
              setGuardado(false);
            }}
          />
        </label>

        <label className="flex items-center justify-between text-sm text-zinc-700 dark:text-zinc-300">
          Recibir novedades por correo
          <Toggle
            checked={notifEmail}
            onChange={(v) => {
              setNotifEmail(v);
              setGuardado(false);
            }}
          />
        </label>

        <button
          type="button"
          onClick={handleGuardar}
          className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Guardar preferencias
        </button>
        {guardado && (
          <p className="text-center text-sm text-green-700 dark:text-green-400">
            Preferencias guardadas (simulado).
          </p>
        )}

        <div className="border-t border-zinc-100 pt-4 dark:border-zinc-800">
          {confirmandoEliminar ? (
            <div className="space-y-2">
              <p className="text-sm text-red-600 dark:text-red-400">
                ¿Seguro que quieres eliminar tu cuenta? Esta acción no se
                puede deshacer.
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmandoEliminar(false)}
                  className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmandoEliminar(false)}
                  className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                  Sí, eliminar (simulado)
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmandoEliminar(true)}
              className="text-sm text-red-600 hover:underline dark:text-red-400"
            >
              Eliminar mi cuenta
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
