import os

from sqlmodel import SQLModel, create_engine

DATABASE_URL = os.getenv(
    "DATABASE_URL", "postgresql+psycopg://workshop:workshop@localhost:5432/workshop"
)
engine = create_engine(DATABASE_URL)


def create_tables():
    import models  # noqa: F401 -- registers the Task table before create_all

    SQLModel.metadata.create_all(engine)  # creates the "task" table if missing
