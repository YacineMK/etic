// In-memory "database": everything is gone when the server restarts.
// In 02-crud-db this file talks to PostgreSQL instead; handlers stay the same.
let tasks = [];
let nextId = 1;

export const all = () => tasks;

export const find = (id) => tasks.find((t) => t.id === id);

export const add = ({ title, done }) => {
  const task = { id: nextId++, title, done };
  tasks.push(task);
  return task;
};

export const update = (task, { title, done }) => Object.assign(task, { title, done });

export const remove = (task) => {
  tasks = tasks.filter((t) => t !== task);
};
