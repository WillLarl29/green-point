import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient, Plan } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

type SeedCenter = {
  nombre: string;
  materiales: string[];
  lat: number;
  lng: number;
  horario: string;
  contacto: string;
  plan: Plan;
};

// Dataset sintético (semilla) — coordenadas aproximadas dentro de San Juan de
// Lurigancho, nombres inspirados en zonas/avenidas reales del distrito.
// No representan centros verificados; sirven para demostrar el buscador.
const centers: SeedCenter[] = [
  { nombre: "Centro de Acopio Zárate", materiales: ["papel", "carton", "plastico"], lat: -12.0084, lng: -77.0013, horario: "L-V 8am-5pm", contacto: "+51 987 111 001", plan: "DESTACADO" },
  { nombre: "Recicladora Canto Grande", materiales: ["plastico", "vidrio", "metal"], lat: -11.9781, lng: -76.9935, horario: "L-S 7am-4pm", contacto: "+51 987 111 002", plan: "ALIADO" },
  { nombre: "Punto Verde Bayóvar", materiales: ["papel", "carton"], lat: -11.9959, lng: -77.0057, horario: "L-V 9am-6pm", contacto: "+51 987 111 003", plan: "GRATIS" },
  { nombre: "EcoAcopio Mangomarca", materiales: ["electronicos", "metal"], lat: -12.0198, lng: -76.9987, horario: "M-S 8am-3pm", contacto: "+51 987 111 004", plan: "GRATIS" },
  { nombre: "Centro Huáscar Recicla", materiales: ["plastico", "papel", "carton"], lat: -11.9662, lng: -76.9878, horario: "L-V 8am-5pm", contacto: "+51 987 111 005", plan: "RECOMENDADO" },
  { nombre: "Acopio Campoy Sostenible", materiales: ["vidrio", "metal"], lat: -12.0027, lng: -76.9765, horario: "L-S 8am-4pm", contacto: "+51 987 111 006", plan: "GRATIS" },
  { nombre: "Recicladora Las Flores", materiales: ["papel", "electronicos"], lat: -11.9895, lng: -77.0102, horario: "L-V 9am-5pm", contacto: "+51 987 111 007", plan: "GRATIS" },
  { nombre: "Punto Limpio Chacarita de Otiña", materiales: ["carton", "plastico"], lat: -12.0251, lng: -77.0041, horario: "L-V 8am-4pm", contacto: "+51 987 111 008", plan: "GRATIS" },
  { nombre: "Centro Media Luna Recicla", materiales: ["plastico", "vidrio"], lat: -11.9723, lng: -77.0029, horario: "L-S 7am-3pm", contacto: "+51 987 111 009", plan: "DESTACADO" },
  { nombre: "EcoPunto San Hilarión", materiales: ["papel", "carton", "metal"], lat: -12.0113, lng: -76.9902, horario: "L-V 8am-6pm", contacto: "+51 987 111 010", plan: "GRATIS" },
  { nombre: "Acopio Caja de Agua", materiales: ["electronicos"], lat: -11.9587, lng: -77.0058, horario: "M-S 9am-5pm", contacto: "+51 987 111 011", plan: "GRATIS" },
  { nombre: "Recicladora Cruz de Motupe", materiales: ["plastico", "papel"], lat: -12.0165, lng: -76.9808, horario: "L-V 8am-5pm", contacto: "+51 987 111 012", plan: "ALIADO" },
  { nombre: "Punto Verde Próceres", materiales: ["carton", "vidrio", "metal"], lat: -11.9932, lng: -76.9994, horario: "L-S 8am-6pm", contacto: "+51 987 111 013", plan: "GRATIS" },
  { nombre: "Centro Fernando Wiesse", materiales: ["plastico", "electronicos"], lat: -12.0032, lng: -76.9871, horario: "L-V 9am-5pm", contacto: "+51 987 111 014", plan: "GRATIS" },
  { nombre: "Acopio Gran Chimú", materiales: ["papel", "carton"], lat: -11.9805, lng: -77.0087, horario: "L-V 8am-4pm", contacto: "+51 987 111 015", plan: "RECOMENDADO" },
  { nombre: "EcoRecicla Los Jardines", materiales: ["vidrio", "plastico"], lat: -12.0219, lng: -76.9922, horario: "L-S 7am-5pm", contacto: "+51 987 111 016", plan: "GRATIS" },
  { nombre: "Punto Limpio 13 de Enero", materiales: ["metal", "electronicos"], lat: -11.9748, lng: -76.9959, horario: "M-S 8am-4pm", contacto: "+51 987 111 017", plan: "GRATIS" },
  { nombre: "Centro Malecón Checa", materiales: ["papel", "plastico", "carton"], lat: -12.0296, lng: -77.0069, horario: "L-V 8am-5pm", contacto: "+51 987 111 018", plan: "GRATIS" },
  { nombre: "Recicladora Zárate Norte", materiales: ["vidrio", "metal", "papel"], lat: -12.0041, lng: -76.9948, horario: "L-S 8am-6pm", contacto: "+51 987 111 019", plan: "DESTACADO" },
  { nombre: "Acopio Bayóvar Sur", materiales: ["plastico", "carton"], lat: -11.9997, lng: -77.0119, horario: "L-V 9am-4pm", contacto: "+51 987 111 020", plan: "GRATIS" },
  { nombre: "EcoPunto Canto Rey", materiales: ["papel", "electronicos"], lat: -11.9631, lng: -76.9902, horario: "L-V 8am-5pm", contacto: "+51 987 111 021", plan: "GRATIS" },
  { nombre: "Centro Cerro Colorado Recicla", materiales: ["carton", "metal"], lat: -12.0178, lng: -77.0121, horario: "M-S 8am-3pm", contacto: "+51 987 111 022", plan: "GRATIS" },
  { nombre: "Recicladora Motupe Verde", materiales: ["plastico", "vidrio", "papel"], lat: -11.9869, lng: -76.9793, horario: "L-V 8am-6pm", contacto: "+51 987 111 023", plan: "ALIADO" },
  { nombre: "Punto Verde Huáscar Sur", materiales: ["carton", "plastico", "electronicos"], lat: -11.9702, lng: -76.9845, horario: "L-S 8am-5pm", contacto: "+51 987 111 024", plan: "GRATIS" },
];

async function main() {
  await prisma.recyclingCenter.deleteMany();

  for (const c of centers) {
    await prisma.recyclingCenter.create({
      data: {
        nombre: c.nombre,
        materiales: c.materiales.join(","),
        lat: c.lat,
        lng: c.lng,
        horario: c.horario,
        contacto: c.contacto,
        plan: c.plan,
      },
    });
  }

  console.log(`Seed completado: ${centers.length} centros creados.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
