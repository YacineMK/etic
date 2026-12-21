# Same functions as seance-1/02-crud-db/fastapi/store.py, plus a Redis cache for the task list:
# read Redis first, else PostgreSQL (then save in Redis). Every write clears the cache.
from sqlmodel import Session, select

import cache
from db import engine
from models import Task, TaskIn


def all_tasks() -> list[Task]:
    cached = cache.get_tasks()
    if cached is not None:
        print("cache HIT: tasks read from Redis")
        return [Task.model_validate(t) for t in cached]
    print("cache MISS: tasks read from PostgreSQL")
    with Session(engine) as session:
        tasks = list(session.exec(select(Task).order_by(Task.id)).all())
    cache.save_tasks([t.model_dump() for t in tasks])
    return tasks


def find(task_id: int) -> Task | None:
    with Session(engine) as session:
        return session.get(Task, task_id)


def add(data: TaskIn) -> Task:
    task = Task.model_validate(data)
    with Session(engine) as session:
        session.add(task)
        session.commit()
        session.refresh(task)
    cache.clear()
    return task


def update(task: Task, data: TaskIn) -> Task:
    task.sqlmodel_update(data.model_dump())
    with Session(engine) as session:
        session.add(task)
        session.commit()
        session.refresh(task)
    cache.clear()
    return task


def remove(task: Task) -> None:
    with Session(engine) as session:
        session.delete(session.get(Task, task.id))
        session.commit()
    cache.clear()
