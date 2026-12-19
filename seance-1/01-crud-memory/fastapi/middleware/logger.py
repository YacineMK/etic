import time

from fastapi import Request


# Runs around every request: prints method, path, status and duration
async def logger(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    ms = (time.perf_counter() - start) * 1000
    print(request.method, request.url.path, response.status_code, f"{ms:.0f}ms")
    return response
