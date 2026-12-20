import type { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";

// Checks "Authorization: Bearer <token>" and saves the user id in res.locals.userId
export function auth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    res.locals.userId = verifyToken(token).id;
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}
