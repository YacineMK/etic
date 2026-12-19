-- INNER JOIN: only the rows that match on both sides
SELECT tasks.title, projects.name AS project
FROM tasks
JOIN projects ON projects.id = tasks.project_id;

-- LEFT JOIN: every user, even without a project (NULL on the right)
SELECT users.name, projects.name AS project
FROM users
LEFT JOIN projects ON projects.owner_id = users.id;

-- N:M: each task with its tags, through the junction table
SELECT tasks.title, string_agg(tags.name, ', ') AS tags
FROM tasks
JOIN task_tags ON task_tags.task_id = tasks.id
JOIN tags      ON tags.id = task_tags.tag_id
GROUP BY tasks.id
ORDER BY tasks.id;

-- Tasks per user, 0 included thanks to LEFT JOIN
SELECT users.name, count(tasks.id) AS tasks
FROM users
LEFT JOIN projects ON projects.owner_id = users.id
LEFT JOIN tasks    ON tasks.project_id = projects.id
GROUP BY users.id
ORDER BY users.id;

-- FULL JOIN: every task and every tag, linked or not (NULL on the missing side)
SELECT tasks.title, tags.name AS tag
FROM tasks
LEFT JOIN task_tags ON task_tags.task_id = tasks.id
FULL JOIN tags      ON tags.id = task_tags.tag_id
ORDER BY tasks.id;

-- CROSS JOIN: every user with every tag (3 x 4 = 12 rows), no ON
SELECT count(*) FROM users CROSS JOIN tags;

-- SELF JOIN: a table joined with itself, here pairs of tasks in the same project
SELECT a.title AS task, b.title AS same_project_as
FROM tasks a
JOIN tasks b ON b.project_id = a.project_id AND b.id > a.id;
