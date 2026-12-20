import { Router } from "express";
import * as productHandler from "../handler/product.handler";
import { auth } from "../middleware/auth";

export const productRouter = Router();

productRouter.get("/", productHandler.getAll);
productRouter.get("/:id", productHandler.getById);
productRouter.post("/", auth, productHandler.create);
productRouter.put("/:id", auth, productHandler.update);
productRouter.delete("/:id", auth, productHandler.remove);
