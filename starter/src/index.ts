import express from "express";
import { migrate } from "drizzle-orm/bun-sql/migrator";
import { db } from "./db";
import { authRouter } from "./routes/auth.routes";
import { productRouter } from "./routes/product.routes";

await migrate(db, { migrationsFolder: "drizzle" });

const app = express();
app.use(express.json());

app.use("/auth", authRouter);
app.use("/products", productRouter);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
