export const MATERIALES = [
  { value: "papel", label: "Papel" },
  { value: "carton", label: "Cartón" },
  { value: "plastico", label: "Plástico" },
  { value: "vidrio", label: "Vidrio" },
  { value: "metal", label: "Metal" },
  { value: "electronicos", label: "Electrónicos" },
] as const;

export const PLAN_INFO: Record<string, { label: string; emoji: string }> = {
  DESTACADO: { label: "Centro destacado", emoji: "⭐" },
  ALIADO: { label: "Centro aliado", emoji: "🤝" },
  RECOMENDADO: { label: "Recomendado", emoji: "📌" },
  GRATIS: { label: "", emoji: "" },
};
