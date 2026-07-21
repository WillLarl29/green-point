"use client";

import { useState } from "react";
import Modal from "./Modal";

type RegistroKind = "ciudadano" | "empresaGeneradora" | "empresaRecolectora";

export default function LoginModal({
  onClose,
  onSuccess,
  onSwitchToRegister,
}: {
  onClose: () => void;
  onSuccess?: (nombre: string) => void;
  onSwitchToRegister?: (kind: RegistroKind) => void;
}) {
  const [enviado, setEnviado] = useState(false);
  const [email, setEmail] = useState("");
  const [modoRecuperar, setModoRecuperar] = useState(false);
  const [recuperado, setRecuperado] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnviado(true);
    onSuccess?.(email.split("@")[0] || "Usuario");
  }

  function handleRecuperar(e: React.FormEvent) {
    e.preventDefault();
    setRecuperado(true);
  }

  if (modoRecuperar) {
    return (
      <Modal title="Recuperar contraseña" onClose={onClose}>
        {recuperado ? (
          <p className="text-sm text-green-700 dark:text-green-400">
            Si el correo existe en nuestro sistema, te enviamos un enlace de
            recuperación (simulado).
          </p>
        ) : (
          <form onSubmit={handleRecuperar} className="space-y-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Correo electrónico
              </label>
              <input
                type="email"
                required
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Enviar enlace de recuperación
            </button>
            <button
              type="button"
              onClick={() => setModoRecuperar(false)}
              className="w-full text-center text-sm text-zinc-500 hover:underline dark:text-zinc-400"
            >
              ← Volver a Ingresar
            </button>
          </form>
        )}
      </Modal>
    );
  }

  return (
    <Modal title="Ingresar" onClose={onClose}>
      {enviado ? (
        <p className="text-sm text-green-700 dark:text-green-400">
          Inicio de sesión simulado. Esta función se conectará a la
          autenticación real más adelante.
        </p>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Correo electrónico
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Contraseña
              </label>
              <input
                type="password"
                required
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                <input type="checkbox" className="accent-emerald-600" />
                Recordarme
              </label>
              <button
                type="button"
                onClick={() => setModoRecuperar(true)}
                className="text-green-700 hover:underline dark:text-green-400"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Ingresar
            </button>
          </form>

          {onSwitchToRegister && (
            <div className="mt-4 border-t border-zinc-100 pt-4 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
              <p className="mb-2">¿No tienes cuenta? Regístrate como:</p>
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => onSwitchToRegister("ciudadano")}
                  className="text-left text-green-700 hover:underline dark:text-green-400"
                >
                  Ciudadano
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchToRegister("empresaGeneradora")}
                  className="text-left text-green-700 hover:underline dark:text-green-400"
                >
                  Empresa Generadora
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchToRegister("empresaRecolectora")}
                  className="text-left text-green-700 hover:underline dark:text-green-400"
                >
                  Centro de Acopio / Recolector
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </Modal>
  );
}
