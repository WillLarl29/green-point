export type CentroConDistancia = {
  id: number;
  nombre: string;
  materiales: string[];
  lat: number;
  lng: number;
  horario: string;
  contacto: string;
  plan: "GRATIS" | "DESTACADO" | "ALIADO" | "RECOMENDADO";
  distanciaKm?: number | null;
};
