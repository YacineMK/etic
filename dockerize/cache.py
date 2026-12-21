import json
import os

import redis

# Both set by compose.yaml. In REDIS_URL, "cache" is the Redis service name: Docker turns it into a hostname
r = redis.Redis.from_url(os.environ["REDIS_URL"], decode_responses=True)
TTL = int(os.environ["CACHE_TTL"])  # seconds: even if a clear is missed, the cache is never older than this
KEY = "tasks:all"


# shortcut: if Redis is down every request fails; catch redis.ConnectionError to fall back to PostgreSQL
def get_tasks() -> list[dict] | None:
    data = r.get(KEY)
    return None if data is None else json.loads(data)


def save_tasks(tasks: list[dict]) -> None:
    r.set(KEY, json.dumps(tasks), ex=TTL)


def clear() -> None:
    r.delete(KEY)
