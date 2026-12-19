import express from "express";
import * as tasks from "./handlers/tasks.js";
import { requireToken } from "./middleware/auth.js";
import { logger } from "./middleware/logger.js";

const app = express();
app.use(express.json()); // turns the JSON body into req.body
app.use(logger);

// Routes: which URL + method runs which handler
app.get("/tasks", tasks.list);
app.get("/tasks/:id", tasks.get);
app.post("/tasks", requireToken, tasks.create);
app.put("/tasks/:id", requireToken, tasks.replace);
app.delete("/tasks/:id", requireToken, tasks.remove);

app.listen(3000, () => {
  console.log("Listening on :3000");
});
