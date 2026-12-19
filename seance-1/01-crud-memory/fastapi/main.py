from fastapi import FastAPI

from handlers import tasks
from middleware.logger import logger
from utils.errors import add_error_handlers

app = FastAPI()
app.middleware("http")(logger)
add_error_handlers(app)
app.include_router(tasks.router)
