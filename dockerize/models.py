from pydantic import StrictBool
from sqlmodel import Field, SQLModel


class TaskIn(SQLModel):
    """The JSON body of POST and PUT."""

    title: str = Field(min_length=1)
    done: StrictBool = False  # rejects "yes", 1, ... like the other stacks


class Task(TaskIn, table=True):
    """A row of the "task" table."""

    id: int | None = Field(default=None, primary_key=True)
