from fastapi import APIRouter, HTTPException, status

from app.api.deps import CanManageDep, CanViewDep, TodoServiceDep
from app.schemas.todo import TodoRead, TodoUpdate, TodoCreate


router = APIRouter(prefix="/todos", tags=["todos"])

@router.get("/", response_model=list[TodoRead], status_code=status.HTTP_200_OK)
def get_todos(service: TodoServiceDep, user: CanViewDep):
    return service.get_todos(user)

@router.get("/{todo_id}", response_model=TodoRead, status_code=status.HTTP_200_OK)
def get_todo(todo_id: int, service: TodoServiceDep, user: CanViewDep):
    todo=service.get_todo(todo_id, user)
    if todo is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")
    return todo

@router.post("/", response_model=TodoRead, status_code=status.HTTP_201_CREATED)
def create_todo(data: TodoCreate, service: TodoServiceDep, user: CanManageDep):
    return service.create_todo(data, user)

@router.patch("/{todo_id}", response_model=TodoRead, status_code=status.HTTP_200_OK)
def update_todo(todo_id: int, data: TodoUpdate, service: TodoServiceDep, user: CanManageDep):
    todo = service.update_todo(todo_id, data, user)
    if todo is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")
    return todo

@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(todo_id: int, service: TodoServiceDep, user: CanManageDep):
    if not service.delete_todo(todo_id, user):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")

@router.delete("/", status_code=status.HTTP_204_NO_CONTENT)
def clear_todos(service: TodoServiceDep, user: CanManageDep):
    service.clear_todos(user)