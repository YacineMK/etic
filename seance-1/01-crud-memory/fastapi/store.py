# In-memory "database": everything is gone when the server restarts.
# In 02-crud-db this file talks to PostgreSQL instead; handlers stay the same.
import itertools

from models import Task, TaskIn

tasks: dict[int, Task] = {}
ids = itertools.count(1)


def all_tasks() -> list[Task]:
    return list(tasks.values())


def find(task_id: int) -> Task | None:
    return tasks.get(task_id)


def add(data: TaskIn) -> Task:
    task = Task(id=next(ids), **data.model_dump())
    tasks[task.id] = task
    return task


def update(task: Task, data: TaskIn) -> Task:
    tasks[task.id] = Task(id=task.id, **data.model_dump())
    return tasks[task.id]


def remove(task: Task) -> None:
    del tasks[task.id]
