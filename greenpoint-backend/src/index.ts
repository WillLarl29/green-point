import "dotenv/config";
import express from "express";
import cors from "cors";
import { centrosRouter } from "./routes/centros";

const app = express();
const port = process.env.PORT ?? 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/centros", centrosRouter);

app.listen(port, () => {
  console.log(`GreenPoint backend escuchando en http://localhost:${port}`);
});
