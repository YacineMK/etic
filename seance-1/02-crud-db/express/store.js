// Same functions as 01-crud-memory/express/store.js, but the data lives in PostgreSQL
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(); // reads DATABASE_URL from .env

export const all = () => prisma.task.findMany({ orderBy: { id: "asc" } });

export const find = (id) => prisma.task.findUnique({ where: { id } });

export const add = ({ title, done }) => prisma.task.create({ data: { title, done } });

export const update = (task, { title, done }) =>
  prisma.task.update({ where: { id: task.id }, data: { title, done } });

export const remove = (task) => prisma.task.delete({ where: { id: task.id } });
