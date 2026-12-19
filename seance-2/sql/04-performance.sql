-- Run after 01 and 02. Adds 1 million tasks to see why indexes matter (takes a few seconds).
INSERT INTO projects (name, owner_id)
SELECT 'Project ' || i, 1 FROM generate_series(1, 1000) AS i; -- ids 4..1003

INSERT INTO tasks (title, project_id)
SELECT 'Task ' || i, 4 + (i - 1) / 1000 -- 1000 tasks per project
FROM generate_series(1, 1000000) AS i;

ANALYZE tasks; -- refresh the statistics the planner uses

-- Before: PostgreSQL does NOT create an index on foreign keys for you
EXPLAIN ANALYZE SELECT * FROM tasks WHERE project_id = 500;

-- The same problem inside a JOIN (COSTS OFF = shorter output)
EXPLAIN (ANALYZE, COSTS OFF)
SELECT tasks.title FROM projects
JOIN tasks ON tasks.project_id = projects.id
WHERE projects.name = 'Project 500';

CREATE INDEX tasks_project_id_idx ON tasks (project_id);

-- After: same queries
EXPLAIN ANALYZE SELECT * FROM tasks WHERE project_id = 500;

EXPLAIN (ANALYZE, COSTS OFF)
SELECT tasks.title FROM projects
JOIN tasks ON tasks.project_id = projects.id
WHERE projects.name = 'Project 500';

-- The price: disk space, and every INSERT now updates the index too
SELECT pg_size_pretty(pg_relation_size('tasks'))                AS table_size,
       pg_size_pretty(pg_relation_size('tasks_project_id_idx')) AS index_size;
