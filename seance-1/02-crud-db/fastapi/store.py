# Same functions as 01-crud-memory/fastapi/store.py, but the data lives in PostgreSQL
from sqlmodel import Session, select

from db import engine
from models import Task, TaskIn


def all_tasks() -> list[Task]:
    with Session(engine) as session:
        return list(session.exec(select(Task).order_by(Task.id)).all())


def find(task_id: int) -> Task | None:
    with Session(engine) as session:
        return session.get(Task, task_id)


def add(data: TaskIn) -> Task:
    task = Task.model_validate(data)
    with Session(engine) as session:
        session.add(task)
        session.commit()
        session.refresh(task)
    return task


def update(task: Task, data: TaskIn) -> Task:
    task.sqlmodel_update(data.model_dump())
    with Session(engine) as session:
        session.add(task)
        session.commit()
        session.refresh(task)
    return task


def remove(task: Task) -> None:
    with Session(engine) as session:
        session.delete(session.get(Task, task.id))
        session.commit()
