import { and, eq } from "drizzle-orm";
import { db } from "../db";
import { products } from "../db/schema";

export async function getAll() {
  return await db.select().from(products);
}

export async function getById(id: number) {
  const result = await db.select().from(products).where(eq(products.id, id));
  return result[0];
}

export async function create(name: string, price: number, userId: number) {
  const result = await db.insert(products).values({ name, price, userId }).returning();
  return result[0];
}

// Only updates if the product belongs to userId
export async function update(id: number, userId: number, name: string, price: number) {
  const result = await db
    .update(products)
    .set({ name, price })
    .where(and(eq(products.id, id), eq(products.userId, userId)))
    .returning();
  return result[0];
}

// Only deletes if the product belongs to userId
export async function remove(id: number, userId: number) {
  const result = await db
    .delete(products)
    .where(and(eq(products.id, id), eq(products.userId, userId)))
    .returning();
  return result[0];
}
