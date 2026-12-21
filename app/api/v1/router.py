from fastapi import APIRouter, Depends

from app.api.deps import verify_token
from app.api.v1 import todos

api_router = APIRouter(prefix="/api/v1", dependencies=[Depends(verify_token)])

api_router.include_router(todos.router)
