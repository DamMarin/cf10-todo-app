from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from app.core.database import get_session
from app.repositories.todo import TodoRepository
from app.services.todo import TodoService

SessionDep = Annotated[Session, Depends(get_session)]

def get_todo_service(session: SessionDep ) -> TodoService:
    repository = TodoRepository(session)
    return TodoService(repository)

TodoServiceDep = Annotated[TodoService, Depends(get_todo_service)]