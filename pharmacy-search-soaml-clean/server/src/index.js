import express from "express";
import { createRoutes } from "./infrastructure/web/routes.js";

const app = express();
app.use(express.json({ limit: "1mb" }));

// CORS para el React local (cuando lo hagamos)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

createRoutes(app);

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`✅ Pharmacy Search BFF running: http://localhost:${PORT}`);
});
