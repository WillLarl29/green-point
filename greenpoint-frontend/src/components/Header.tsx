"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import LoginModal from "./LoginModal";
import RegistroCiudadanoModal from "./RegistroCiudadanoModal";
import RegistroEmpresaModal from "./RegistroEmpresaModal";

type ModalKind = "login" | "ciudadano" | "empresa" | null;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function openModal(kind: ModalKind) {
    setMenuOpen(false);
    setActiveModal(kind);
  }

  return (
    <>
      <header className="sticky top-0 z-[1000] border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-black/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-green-700 dark:text-green-400"
          >
            🌿 GreenPoint
          </Link>

          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
              title="Eco-Puntos acumulados"
            >
              🍃 250 Puntos
            </div>

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Cuenta"
                aria-expanded={menuOpen}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-lg text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                👤
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                  <button
                    type="button"
                    onClick={() => openModal("login")}
                    className="block w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    Ingresar
                  </button>
                  <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />
                  <button
                    type="button"
                    onClick={() => openModal("ciudadano")}
                    className="block w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    Registrarme como Ciudadano
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal("empresa")}
                    className="block w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    Registrarme como Centro de Acopio / Empresa
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {activeModal === "login" && (
        <LoginModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === "ciudadano" && (
        <RegistroCiudadanoModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === "empresa" && (
        <RegistroEmpresaModal onClose={() => setActiveModal(null)} />
      )}
    </>
  );
}
