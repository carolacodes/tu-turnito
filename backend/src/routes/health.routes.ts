import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({
    status: "ok",
    service: "tu-turnito-api",
    timestamp: new Date().toISOString(),
  });
});

export default router;