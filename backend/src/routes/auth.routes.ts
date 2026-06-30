import { Router } from "express";
import { getMe, getProfile } from "../controllers/auth.controller.js";
import { requireAuth } from "../middlewares/requireAuth.js";

const router = Router();

router.get("/me", requireAuth, getMe);
router.get("/profile", requireAuth, getProfile);

export default router;