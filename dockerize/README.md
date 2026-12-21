# Dockerize: FastAPI + PostgreSQL + Redis

The `/tasks` API from Session 1 (`seance-1/02-crud-db/fastapi`), packaged with Docker. One command starts 3 containers:

| Service | Image | Role |
|---|---|---|
| `api` | built from `Dockerfile` | the FastAPI app, on http://localhost:3000 |
| `db` | `postgres:17` | stores the tasks |
| `cache` | `redis:8-alpine` | keeps the task list in memory for a few seconds |

## Run it

```bash
cd dockerize
cp .env.example .env        # then change the passwords in .env
docker compose up --build
```

- http://localhost:3000/tasks shows `[]`
- http://localhost:3000/docs shows the interactive API docs

Stop with `Ctrl + C`, then `docker compose down` (keeps the data) or `docker compose down -v` (deletes it).

## The files

| File | What it does |
|---|---|
| `Dockerfile` | The recipe for the `api` image |
| `.dockerignore` | What `COPY . .` must skip: `.env`, `.venv`, `__pycache__` |
| `compose.yaml` | The 3 services, their settings, and the order they start in |
| `.env.example` | The settings to copy into `.env` |
| `cache.py`, `store.py` | The Redis cache (see below) |
| everything else | Same code as `seance-1/02-crud-db/fastapi` |

### The Dockerfile, line by line

| Line | Why |
|---|---|
| `FROM python:3.13-slim` | Start from an image that already has Python. `slim` is a smaller version. |
| `ENV PYTHONUNBUFFERED=1` | Show `print()` in `docker compose logs` right away. |
| `WORKDIR /app` | Work in `/app` inside the image. |
| `COPY requirements.txt .` then `RUN pip install ...` | Dependencies first: Docker reuses this layer until `requirements.txt` changes, so a rebuild after a code change takes seconds. |
| `COPY . .` | Then the code. |
| `EXPOSE 3000` | Documents the port the app uses. |
| `CMD ["fastapi", "run", ...]` | `fastapi run` (not `dev`) listens on `0.0.0.0`, so it accepts connections from outside the container. |

### .env: no secrets in the code

```
.env  →  ${POSTGRES_PASSWORD} in compose.yaml  →  DATABASE_URL in the container  →  os.environ["DATABASE_URL"] in Python
```

- `.env` holds the values. It is in `.gitignore` (never committed) and in `.dockerignore` (never copied into the image).
- Docker Compose reads `.env` automatically and replaces every `${...}` in `compose.yaml`.
- The `environment:` block passes the values to the container, and Python reads them with `os.environ["..."]`.
- `.env.example` is committed, so everyone knows which values to set.

### compose.yaml, the important parts

- **`@db:5432` in `DATABASE_URL`**: inside the compose network, a service name is a hostname. The API reaches PostgreSQL at `db` and Redis at `cache`, not at `localhost`.
- **`depends_on` with `condition: service_healthy`**: the API starts only once PostgreSQL accepts connections (the `healthcheck` tests it). A plain `depends_on` only waits for the container to *start*, and the API would crash while creating its table.
- **No `ports:` on `db` and `cache`**: only the API can reach them. It's safer, and it doesn't clash with the Session 1 and 2 databases on port 5432.
- **`volumes: pgdata`**: the tasks survive `docker compose down`. Redis has no volume: a cache can always be rebuilt from PostgreSQL.

## The Redis cache

`GET /tasks` uses the **cache-aside** pattern:

1. Look in Redis, under the key `tasks:all`.
2. Found: return it. That's a **HIT**.
3. Not found: read PostgreSQL, save the result in Redis for `CACHE_TTL` seconds, return it. That's a **MISS**.
4. Every create, update or delete clears the key, so the next read is fresh.

See it work, in a second terminal (use the `API_TOKEN` from your `.env`):

```bash
curl localhost:3000/tasks
curl localhost:3000/tasks
docker compose logs api | grep cache                # cache MISS, then cache HIT
docker compose exec cache redis-cli GET tasks:all   # the cached JSON
docker compose exec cache redis-cli TTL tasks:all   # seconds before it expires

curl -X POST localhost:3000/tasks -H "Authorization: Bearer YOUR_API_TOKEN" \
     -H "Content-Type: application/json" -d '{"title": "Dockerize the API"}'
docker compose exec cache redis-cli GET tasks:all   # (nil): the write cleared the cache
```

Look inside the database: `docker compose exec db psql -U workshop -d workshop -c 'SELECT * FROM task;'` (use your `POSTGRES_USER` and `POSTGRES_DB`).

## Common problems

| Message | Fix |
|---|---|
| `required variable POSTGRES_PASSWORD is missing a value` | There is no `.env` yet: `cp .env.example .env`. |
| `password authentication failed for user` | You changed the password in `.env` after the first start. PostgreSQL only reads it when its volume is created: `docker compose down -v` (deletes the data), then start again. |
| `port is already allocated` | Another server uses port 3000: stop it, or change `API_PORT` in `.env`. |
