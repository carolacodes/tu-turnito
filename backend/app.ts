import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/auth.routes.js";
import healthRoutes from "./src/routes/health.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  return res.json({
    message: "Tu Turnito API funcionando 🚀",
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);

export default app;