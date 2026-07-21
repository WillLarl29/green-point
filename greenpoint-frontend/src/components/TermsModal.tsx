"use client";

import Modal from "./Modal";

export default function TermsModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Términos y Condiciones" onClose={onClose}>
      <div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-300">
        <p className="text-xs text-zinc-400 dark:text-zinc-500">
          Documento preliminar para la versión MVP de EcoMapa. No constituye
          un contrato legal definitivo.
        </p>

        <section>
          <h3 className="mb-1 font-semibold text-zinc-800 dark:text-zinc-100">
            1. Uso de la plataforma
          </h3>
          <p>
            EcoMapa conecta a personas y empresas que generan materiales
            reciclables con centros de acopio y recicladores formales. La
            plataforma es un intermediario informativo: no participa
            directamente en la recolección ni el transporte de materiales.
          </p>
        </section>

        <section>
          <h3 className="mb-1 font-semibold text-zinc-800 dark:text-zinc-100">
            2. Datos personales
          </h3>
          <p>
            Los datos de contacto (nombre, WhatsApp, distrito) se usan
            únicamente para facilitar la coordinación entre generadores y
            centros de reciclaje. No se comparten con terceros con fines
            distintos a ese propósito.
          </p>
        </section>

        <section>
          <h3 className="mb-1 font-semibold text-zinc-800 dark:text-zinc-100">
            3. Responsabilidad
          </h3>
          <p>
            La coordinación de recojo, horarios y condiciones se acuerda
            directamente entre el usuario y el centro de reciclaje. EcoMapa no
            se responsabiliza por acuerdos, pagos o disputas entre las
            partes.
          </p>
        </section>

        <section>
          <h3 className="mb-1 font-semibold text-zinc-800 dark:text-zinc-100">
            4. Contenido patrocinado
          </h3>
          <p>
            Los centros con plan "Destacado", "Aliado" o "Recomendado" pagan
            por mayor visibilidad en los resultados de búsqueda. Esta
            condición se identifica siempre con una etiqueta visible junto al
            nombre del centro.
          </p>
        </section>

        <section>
          <h3 className="mb-1 font-semibold text-zinc-800 dark:text-zinc-100">
            5. Contacto
          </h3>
          <p>
            Para consultas sobre estos términos, escríbenos a través de los
            canales de contacto publicados en la plataforma.
          </p>
        </section>
      </div>
    </Modal>
  );
}
