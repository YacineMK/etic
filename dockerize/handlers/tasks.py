# What each route does. Same file in 01 and 02: only store.py changes.
from fastapi import APIRouter, Depends, HTTPException

import store
from middleware.auth import require_token
from models import Task, TaskIn

# In FastAPI the decorator is the route: URL + method -> handler function
router = APIRouter(prefix="/tasks")
auth = [Depends(require_token)]


def find_or_404(task_id: int) -> Task:
    task = store.find(task_id)
    if task is None:
        raise HTTPException(404, "Task not found")
    return task


@router.get("")
def list_tasks() -> list[Task]:
    return store.all_tasks()


@router.get("/{task_id}")
def get_task(task_id: int) -> Task:
    return find_or_404(task_id)


@router.post("", status_code=201, dependencies=auth)
def create_task(body: TaskIn) -> Task:
    return store.add(body)


@router.put("/{task_id}", dependencies=auth)
def replace_task(task_id: int, body: TaskIn) -> Task:
    return store.update(find_or_404(task_id), body)


@router.delete("/{task_id}", status_code=204, dependencies=auth)
def delete_task(task_id: int):
    store.remove(find_or_404(task_id))
