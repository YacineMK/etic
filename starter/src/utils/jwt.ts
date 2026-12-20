import jwt from "jsonwebtoken";

export function signToken(id: number) {
  return jwt.sign({ id }, process.env.JWT_SECRET!, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, process.env.JWT_SECRET!) as { id: number };
}
