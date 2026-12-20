import { Router } from "express";
import * as authHandler from "../handler/auth.handler";

export const authRouter = Router();

authRouter.post("/register", authHandler.register);
authRouter.post("/login", authHandler.login);
