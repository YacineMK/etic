// Every error has the same shape: {"error": "..."}
export const notFound = (res) => res.status(404).json({ error: "Task not found" });

export const badRequest = (res, error) => res.status(400).json({ error });
