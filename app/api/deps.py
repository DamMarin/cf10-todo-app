from typing import Annotated, Any

import jwt
from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_session
from app.core.security import decode_token, oauth2_scheme
from app.repositories.todo import TodoRepository
from app.schemas.user import CurrentUser
from app.services.todo import TodoService

SessionDep = Annotated[Session, Depends(get_session)]

def get_todo_service(session: SessionDep ) -> TodoService:
    repository = TodoRepository(session)
    return TodoService(repository)

TodoServiceDep = Annotated[TodoService, Depends(get_todo_service)]

def verify_token(token: Annotated[str, Depends(oauth2_scheme)]) -> dict[str, Any]:
    try:
        return decode_token(token)
    except jwt.PyJWKClientConnectionError as error:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Keycloak is not available"
        ) from error
    except jwt.PyJWTError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        ) from error

def get_current_user(claims: Annotated[dict[str, Any], Depends(verify_token)]) -> CurrentUser:
    roles = claims.get("resource_access", {}).get("todo-app", {}).get("roles", [])
    return CurrentUser(id=claims["sub"], permissions=roles)

CurrentUserDep = Annotated[CurrentUser, Depends(get_current_user)]

def require_view(user: CurrentUserDep) -> CurrentUser:
    if not user.can("todos:view"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="You are not allowed to view todos"
        )
    return user

def require_manage(user: CurrentUserDep) -> CurrentUser:
    if not user.can("todos:manage"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="You are not allowed to change todos"
        )
    return user

CanViewDep = Annotated[CurrentUser, Depends(require_view)]
CanManageDep = Annotated[CurrentUser, Depends(require_manage)]
