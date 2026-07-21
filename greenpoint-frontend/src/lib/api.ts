// URL usada por el navegador (cliente) para llamar al backend.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

// URL usada por el servidor de Next.js (SSR) para llamar al backend.
// En Docker, el frontend y el backend son contenedores distintos en la misma
// red, así que el servidor debe usar el nombre del servicio (ej. "backend")
// en vez de "localhost", que dentro del contenedor no apunta al backend.
export const API_URL_SERVER = process.env.API_URL_INTERNAL ?? API_URL;
