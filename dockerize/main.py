from fastapi import FastAPI

from db import create_tables
from handlers import tasks
from middleware.logger import logger
from utils.errors import add_error_handlers

create_tables()
app = FastAPI()
app.middleware("http")(logger)
add_error_handlers(app)
app.include_router(tasks.router)
