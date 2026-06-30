import type { Request, Response } from "express";
import { getProfileByUserId } from "../services/auth.service.js";

export function getMe(req: Request, res: Response) {
  return res.json({
    user: req.user,
  });
}

export async function getProfile(req: Request, res: Response) {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message: "Usuario no autenticado.",
      });
    }

    const profile = await getProfileByUserId(userId);

    return res.json({
      profile,
    });
  } catch (error) {
    return res.status(404).json({
      message: "Profile no encontrado.",
    });
  }
}