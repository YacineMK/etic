# ETIC Backend Workshop

Code examples for the backend workshop. Every example exists in **Express** (JavaScript), **FastAPI** (Python) and **Go Fiber** (Go).
The three versions have the same routes and the same JSON, and all run on **http://localhost:3000**.

```
seance-1/
  00-hello-server/    the smallest server: GET / → {"message": "Hello, backend!"}
  01-crud-memory/     CRUD API for /tasks, data kept in memory
  02-crud-db/         the same API, data saved in PostgreSQL (with an ORM)
  requests.http       ready-made requests to test any of them
seance-2/
  sql/                data modeling, joins and performance, in plain SQL
dockerize/            the FastAPI API with PostgreSQL and Redis, all in Docker (settings in .env)
ressources/           what to learn after the workshop (FastAPI, Docker, DevOps, system design)
```

## 1. Install the tools (once)

You only need the tools for the language you want to try. Docker is needed for the database examples.

| Tool | Version | Check it works | Needed for |
|---|---|---|---|
| [Node.js](https://nodejs.org) | 20 or newer | `node -v` | Express |
| [Python](https://www.python.org/downloads/) | 3.12 or newer | `python3 --version` | FastAPI |
| [Go](https://go.dev/dl/) | 1.26 or newer | `go version` | Go Fiber |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | any recent | `docker compose version` | `02-crud-db`, `seance-2` |
| [VS Code](https://code.visualstudio.com) + **REST Client** extension | optional | | sending the requests |

> **Windows:** type `python` instead of `python3`, and activate the virtual environment with `.venv\Scripts\activate` instead of `source .venv/bin/activate`.

## 2. Run a project

Run **one server at a time**, since they all use port 3000. Stop a server with `Ctrl + C`.
Each command block starts from the root of this repository.

### Session 1 · 00 — Hello server

```bash
# Express
cd seance-1/00-hello-server/express
npm install
npm start
```

```bash
# FastAPI
cd seance-1/00-hello-server/fastapi
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev main.py --port 3000
```

```bash
# Go Fiber
cd seance-1/00-hello-server/fiber
go run .
```

**Check:** open http://localhost:3000 in your browser. You should see `{"message":"Hello, backend!"}`.

### Session 1 · 01 — CRUD in memory

Same commands, in the `01-crud-memory` folder:

```bash
# Express
cd seance-1/01-crud-memory/express
npm install
npm start
```

```bash
# FastAPI
cd seance-1/01-crud-memory/fastapi
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev main.py --port 3000
```

```bash
# Go Fiber
cd seance-1/01-crud-memory/fiber
go run .
```

**Check:** http://localhost:3000/tasks shows `[]`. Then send the requests from [section 3](#3-test-the-api).
Restart the server: your tasks are gone, because they only lived in memory.

### Session 1 · 02 — CRUD with PostgreSQL

**Step 1: start the database** (Docker must be running):

```bash
cd seance-1/02-crud-db
docker compose up -d
```

This starts PostgreSQL on `localhost:5432` (user `workshop`, password `workshop`, database `workshop`).

**Step 2: start one server.** From `seance-1/02-crud-db`:

```bash
# Express (Prisma): needs a .env file and the table created once
cd express
cp .env.example .env
npm install
npx prisma db push
npm start
```

```bash
# FastAPI (SQLModel): creates the table by itself on startup
cd fastapi
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev main.py --port 3000
```

```bash
# Go Fiber (GORM): creates the table by itself on startup
cd fiber
go run .
```

**Check:** create a few tasks, restart the server, then list the tasks again: they are still there.
Each ORM names its table differently (`Task`, `task`, `tasks`), so tasks created with Express won't show up in FastAPI or Fiber.

### Session 2 — SQL (modeling, joins, performance)

No web server here: you run SQL files in PostgreSQL. This database also uses port 5432, so **stop the Session 1 database first**.

```bash
cd seance-1/02-crud-db && docker compose stop && cd ../..   # if it was running

cd seance-2
docker compose up -d
docker compose exec db psql -U workshop -d modeling -f /sql/01-schema.sql
docker compose exec db psql -U workshop -d modeling -f /sql/02-seed.sql
docker compose exec db psql -U workshop -d modeling -f /sql/03-joins.sql
docker compose exec db psql -U workshop -d modeling -f /sql/04-performance.sql
```

- `02-seed.sql` ends with one `ERROR`. That is on purpose: it shows a foreign key refusing bad data.
- `04-performance.sql` adds 1 million rows and takes a few seconds.
- To type your own queries: `docker compose exec db psql -U workshop -d modeling` (quit with `\q`).
- To start again from zero, run `01` then `02` again.

More details: [seance-2/README.md](seance-2/README.md).

### Dockerize — FastAPI + PostgreSQL + Redis

Everything runs in Docker, nothing to install except Docker. Stop the other servers on port 3000 first.

```bash
cd dockerize
cp .env.example .env
docker compose up --build
```

Step-by-step explanation: [dockerize/README.md](dockerize/README.md).

## 3. Test the API

The CRUD servers (`01` and `02`) all answer the same requests:

| Method | URL | Body | Needs the token |
|---|---|---|---|
| GET | `/tasks` | | no |
| GET | `/tasks/1` | | no |
| POST | `/tasks` | `{"title": "Learn HTTP"}` | yes |
| PUT | `/tasks/1` | `{"title": "Learn HTTP", "done": true}` | yes |
| DELETE | `/tasks/1` | | yes |

The token is the header `Authorization: Bearer workshop`. It is a fixed demo token.

**With VS Code:** install the **REST Client** extension (by Huachao Mao) and open [`seance-1/requests.http`](seance-1/requests.http).
Click **Send Request** above a request. Send **Create a task** first: the next requests use the id it returns.

**With curl:**

```bash
curl localhost:3000/tasks
curl -X POST localhost:3000/tasks -H "Authorization: Bearer workshop" \
     -H "Content-Type: application/json" -d '{"title": "Learn HTTP"}'
```

## 4. Stop everything

- Server: `Ctrl + C` in its terminal.
- Database: `docker compose stop` in the folder where you started it. Your data is kept.
- Delete the database data too: `docker compose down -v`.

## 5. Common problems

| Message | Fix |
|---|---|
| `EADDRINUSE` / `address already in use :3000` | Another server is still running. Stop it with `Ctrl + C`. |
| `port 5432 ... already allocated` | The other session's database is running. `docker compose stop` it first. |
| `Cannot connect to the Docker daemon` | Start Docker Desktop. |
| `fastapi: command not found` | Activate the virtual environment: `source .venv/bin/activate`. |
| `Environment variable not found: DATABASE_URL` (Express) | You skipped `cp .env.example .env`. |
| `The table "public.Task" does not exist` (Express) | Run `npx prisma db push`. |
| `connection refused` on port 5432 | The database is not started: `docker compose up -d` in `seance-1/02-crud-db`. |
| `go.mod requires go >= 1.26.0` | Update Go to 1.26 or newer. |
