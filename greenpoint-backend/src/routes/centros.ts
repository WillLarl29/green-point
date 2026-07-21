import { Router } from "express";
import { prisma } from "../lib/prisma";
import { haversineKm } from "../lib/distance";
import { PLAN_WEIGHT } from "../lib/planWeight";

export const centrosRouter = Router();

centrosRouter.get("/", async (req, res) => {
  const material = typeof req.query.material === "string" ? req.query.material : null;
  const lat = typeof req.query.lat === "string" ? parseFloat(req.query.lat) : null;
  const lng = typeof req.query.lng === "string" ? parseFloat(req.query.lng) : null;

  const centros = await prisma.recyclingCenter.findMany({
    where: material ? { materiales: { contains: material } } : undefined,
  });

  const conDistancia = centros.map((c) => ({
    ...c,
    materiales: c.materiales.split(","),
    distanciaKm:
      lat !== null && lng !== null
        ? Math.round(haversineKm(lat, lng, c.lat, c.lng) * 10) / 10
        : null,
  }));

  conDistancia.sort((a, b) => {
    const planDiff = PLAN_WEIGHT[a.plan] - PLAN_WEIGHT[b.plan];
    if (planDiff !== 0) return planDiff;
    if (a.distanciaKm !== null && b.distanciaKm !== null) {
      return a.distanciaKm - b.distanciaKm;
    }
    return a.nombre.localeCompare(b.nombre);
  });

  res.json({ centros: conDistancia });
});

centrosRouter.get("/:id", async (req, res) => {
  const centro = await prisma.recyclingCenter.findUnique({
    where: { id: Number(req.params.id) },
  });

  if (!centro) {
    return res.status(404).json({ error: "Centro no encontrado" });
  }

  res.json({ centro: { ...centro, materiales: centro.materiales.split(",") } });
});
