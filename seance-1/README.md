# Séance 1 — Introduction & foundations

Every example exists in **Express 5**, **FastAPI** and **Go Fiber v3**, with the same routes,
the same JSON and the same status codes, on **port 3000**.

Needs: Node 20+, Python 3.12+, Go 1.26+, Docker (for example 2).

| Folder | What it shows |
|---|---|
| `00-hello-server` | The smallest HTTP server: `GET /` → `{"message":"Hello, backend!"}` |
| `01-crud-memory` | CRUD on `/tasks`, data kept in memory, logger + token middleware |
| `02-crud-db` | Exactly the same app, but the data is saved in PostgreSQL with an ORM |

## How the code is organised

Same layers in every stack:

| Layer | Express | FastAPI | Fiber | Job |
|---|---|---|---|---|
| Entry + routes | `index.js` | `main.py` | `main.go` | Create the app, plug middleware, map URL → handler |
| Handlers | `handlers/tasks.js` | `handlers/tasks.py` | `handlers/tasks.go` | What each route does |
| Middleware | `middleware/` | `middleware/` | `middleware/` | Logger (every request) and token check (writes) |
| Utils | `utils/` | `utils/` | `utils/` | Validation and the `{"error": ...}` responses |
| Models | – | `models.py` | `models/task.go` | The shape of a task |
| Store | `store.js` | `store.py` | `store/tasks.go` | Where the data lives |

**Compare 01 and 02:** handlers, middleware and utils are identical (in Fiber only the import paths differ).
Only the store changes, from a list in memory to the database. That's the point of the layers.

## Run

```bash
# Express (in any example folder)
cd express && npm install && npm start

# FastAPI
cd fastapi && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && fastapi dev main.py --port 3000

# Go Fiber
cd fiber && go run .
```

Example 2 needs the database first:

```bash
cd 02-crud-db && docker compose up -d          # PostgreSQL on localhost:5432
cd express && cp .env.example .env && npx prisma db push   # Express only: create the table
```

FastAPI and Fiber create their table on startup and default to the same connection string
(`postgresql://workshop:workshop@localhost:5432/workshop`); set `DATABASE_URL` to change it.

## Test with requests.http

[`requests.http`](requests.http) holds every request (success and errors). Start one server, then:

- **VS Code:** install the **REST Client** extension (by Huachao Mao), open `requests.http`
  and click **Send Request** above any `###` block (or `Ctrl+Alt+R`). The response opens on the right.
- **JetBrains IDEs** (WebStorm, PyCharm, GoLand): open the file and click the green ▶ next to a request.
  The `{{createTask...}}` variable is REST Client syntax: in JetBrains, replace it with the id you got from *Create*.

Send **Create a task** first: *Get*, *Replace* and *Delete* reuse the id it returns.

No editor? Same thing with curl:

```bash
curl -X POST localhost:3000/tasks -H "Authorization: Bearer workshop" \
     -H "Content-Type: application/json" -d '{"title": "Learn HTTP"}'
```

## The API

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/tasks` | 200 | |
| GET | `/tasks/:id` | 200 | 404 |
| POST | `/tasks` | 201 | 400, 401 |
| PUT | `/tasks/:id` | 200 | 400, 401, 404 |
| DELETE | `/tasks/:id` | 204 | 401, 404 |

Body for POST/PUT: `{"title": "Learn HTTP", "done": false}` (`done` is optional).
Writes need the header `Authorization: Bearer workshop`, a fixed demo token. Real JWT login comes later.
Errors always look like `{"error": "Task not found"}`.

Things to try live: restart the example-1 server and the tasks are gone; restart example 2 and they're still there.
