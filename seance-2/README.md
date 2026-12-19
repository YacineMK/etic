# Séance 2 — Databases

The SQL behind the Session 2 slides, on PostgreSQL 17. Every output shown on the slides comes from these files.

| File | What it shows |
|---|---|
| `sql/01-schema.sql` | The ERD as tables: users, profiles (1:1), projects and tasks (1:N), tags + task_tags (N:M) |
| `sql/02-seed.sql` | A small data set, and one insert that fails on purpose (foreign key) |
| `sql/03-joins.sql` | INNER, LEFT, FULL, CROSS and SELF joins, GROUP BY |
| `sql/04-performance.sql` | 1 million tasks: EXPLAIN ANALYZE before and after an index, on a WHERE and on a JOIN |

## Run

Stop the séance-1 database first, it uses the same port: `cd ../seance-1/02-crud-db && docker compose stop`.

```bash
docker compose up -d
docker compose exec db psql -U workshop -d modeling -f /sql/01-schema.sql
docker compose exec db psql -U workshop -d modeling -f /sql/02-seed.sql
docker compose exec db psql -U workshop -d modeling -f /sql/03-joins.sql
docker compose exec db psql -U workshop -d modeling -f /sql/04-performance.sql
```

Type your own queries: `docker compose exec db psql -U workshop -d modeling`.

Start over: run 01 then 02 again (01 drops every table). Run 04 once after that: it adds 1 million rows each time.
