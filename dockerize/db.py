import os

from sqlmodel import SQLModel, create_engine

# Set by compose.yaml from the values in .env: no password in the code
engine = create_engine(os.environ["DATABASE_URL"])


def create_tables():
    import models  # noqa: F401 -- registers the Task table before create_all

    SQLModel.metadata.create_all(engine)  # creates the "task" table if missing
