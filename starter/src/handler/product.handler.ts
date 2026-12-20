import type { Request, Response } from "express";
import * as productService from "../service/product.service";

export async function getAll(req: Request, res: Response) {
  const products = await productService.getAll();
  res.json(products);
}

export async function getById(req: Request, res: Response) {
  const product = await productService.getById(Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json(product);
}

export async function create(req: Request, res: Response) {
  const { name, price } = req.body || {};
  if (!name || typeof price !== "number") return res.status(400).json({ error: "name and price required" });

  const product = await productService.create(name, price, res.locals.userId);
  res.status(201).json(product);
}

export async function update(req: Request, res: Response) {
  const { name, price } = req.body || {};
  if (!name || typeof price !== "number") return res.status(400).json({ error: "name and price required" });

  const product = await productService.update(Number(req.params.id), res.locals.userId, name, price);
  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json(product);
}

export async function remove(req: Request, res: Response) {
  const product = await productService.remove(Number(req.params.id), res.locals.userId);
  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json({ message: "Product deleted" });
}
