// What each route does. Same file in 01 and 02: only store.js changes.
import * as store from "../store.js";
import { badRequest, notFound } from "../utils/errors.js";
import { invalidTask } from "../utils/validate.js";

// The task from the URL, or null
const findTask = async (req) => {
  const id = Number(req.params.id);
  return Number.isInteger(id) ? store.find(id) : null;
};

export const list = async (req, res) => {
  res.json(await store.all());
};

export const get = async (req, res) => {
  const task = await findTask(req);
  if (!task) return notFound(res);
  res.json(task);
};

export const create = async (req, res) => {
  const error = invalidTask(req.body);
  if (error) return badRequest(res, error);
  const { title, done = false } = req.body;
  res.status(201).json(await store.add({ title, done }));
};

export const replace = async (req, res) => {
  const task = await findTask(req);
  if (!task) return notFound(res);
  const error = invalidTask(req.body);
  if (error) return badRequest(res, error);
  const { title, done = false } = req.body;
  res.json(await store.update(task, { title, done }));
};

export const remove = async (req, res) => {
  const task = await findTask(req);
  if (!task) return notFound(res);
  await store.remove(task);
  res.status(204).end();
};
