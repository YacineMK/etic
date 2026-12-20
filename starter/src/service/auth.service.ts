import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";
import { signToken } from "../utils/jwt";

// Returns null if the email is already taken
export async function register(email: string, password: string) {
  const existing = await db.select().from(users).where(eq(users.email, email));
  if (existing.length > 0) return null;

  const hash = await Bun.password.hash(password);
  const result = await db.insert(users).values({ email, password: hash }).returning();
  const user = result[0]!;

  return { id: user.id, email: user.email, token: signToken(user.id) };
}

// Returns null if the email or password is wrong
export async function login(email: string, password: string) {
  const result = await db.select().from(users).where(eq(users.email, email));
  const user = result[0];
  if (!user) return null;

  const ok = await Bun.password.verify(password, user.password);
  if (!ok) return null;

  return { id: user.id, email: user.email, token: signToken(user.id) };
}
