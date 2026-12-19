-- The model from the ERD slide. Safe to re-run: it starts from scratch.
DROP TABLE IF EXISTS task_tags, tags, tasks, projects, profiles, users;

CREATE TABLE users (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 1:1  the primary key is also the foreign key, so at most one profile per user
CREATE TABLE profiles (
  user_id INT PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
  bio     TEXT
);

-- 1:N  one user owns many projects: the foreign key goes on the "many" side
CREATE TABLE projects (
  id       SERIAL PRIMARY KEY,
  name     TEXT NOT NULL,
  owner_id INT NOT NULL REFERENCES users (id)
);

CREATE TABLE tasks (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL,
  done       BOOLEAN NOT NULL DEFAULT false,
  project_id INT NOT NULL REFERENCES projects (id) ON DELETE CASCADE
);

CREATE TABLE tags (
  id   SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

-- N:M  a junction table: one row per (task, tag) pair
CREATE TABLE task_tags (
  task_id INT REFERENCES tasks (id) ON DELETE CASCADE,
  tag_id  INT REFERENCES tags (id) ON DELETE CASCADE,
  PRIMARY KEY (task_id, tag_id)
);
