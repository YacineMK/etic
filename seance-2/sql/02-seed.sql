INSERT INTO users (name, email) VALUES
  ('Amine', 'amine@example.com'),
  ('Sara',  'sara@example.com'),
  ('Yanis', 'yanis@example.com'); -- no project yet: watch him in the LEFT JOIN

INSERT INTO profiles (user_id, bio) VALUES
  (1, 'Backend student'),
  (2, 'Loves SQL');

INSERT INTO projects (name, owner_id) VALUES
  ('Workshop API', 1),
  ('Portfolio',    1),
  ('Mobile app',   2);

INSERT INTO tasks (title, done, project_id) VALUES
  ('Learn HTTP',         true,  1),
  ('Build the CRUD',     false, 1),
  ('Add JWT',            false, 1),
  ('Write the README',   true,  2),
  ('Design the screens', false, 3);

INSERT INTO tags (name) VALUES ('backend'), ('security'), ('docs'), ('urgent'); -- urgent: on no task (see FULL JOIN)

INSERT INTO task_tags (task_id, tag_id) VALUES (1, 1), (2, 1), (3, 1), (3, 2), (4, 3);

-- Fails on purpose: project 99 does not exist, the foreign key refuses it
INSERT INTO tasks (title, project_id) VALUES ('Orphan task', 99);
