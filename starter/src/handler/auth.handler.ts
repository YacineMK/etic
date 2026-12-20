import type { Request, Response } from "express";
import * as authService from "../service/auth.service";

export async function register(req: Request, res: Response) {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "email and password required" });

  const user = await authService.register(email, password);
  if (!user) return res.status(409).json({ error: "Email already registered" });

  res.status(201).json(user);
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "email and password required" });

  const user = await authService.login(email, password);
  if (!user) return res.status(401).json({ error: "Invalid email or password" });

  res.json(user);
}
