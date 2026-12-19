from typing import Annotated

from fastapi import Header, HTTPException


# A FastAPI "dependency": runs before the route, like a middleware.
# shortcut: one static token for the demo, a real JWT login comes later
def require_token(authorization: Annotated[str | None, Header()] = None):
    if authorization != "Bearer workshop":
        raise HTTPException(401, "Missing or wrong token")
