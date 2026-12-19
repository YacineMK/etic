from pydantic import BaseModel, Field, StrictBool


class TaskIn(BaseModel):
    """The JSON body of POST and PUT."""

    title: str = Field(min_length=1)
    done: StrictBool = False  # rejects "yes", 1, ... like the other stacks


class Task(TaskIn):
    id: int
