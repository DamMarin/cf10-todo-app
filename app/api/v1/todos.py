from fastapi import APIRouter, HTTPException, status

from app.api.deps import TodoServiceDep
from app.schemas.todo import TodoRead, TodoUpdate, TodoCreate


router = APIRouter(prefix="/todos", tags=["todos"])

@router.get("/", response_model=list[TodoRead], status_code=status.HTTP_200_OK)
def get_todos(service: TodoServiceDep):
    return service.get_todos()

@router.get("/{todo_id}", response_model=TodoRead, status_code=status.HTTP_200_OK)
def get_todo(todo_id: int, service: TodoServiceDep):
    todo=service.get_todo(todo_id)
    if todo is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")
    return todo

@router.post("/", response_model=TodoRead, status_code=status.HTTP_201_CREATED)
def create_todo(data: TodoCreate, service: TodoServiceDep):
    return service.create_todo(data)

@router.patch("/{todo_id}", response_model=TodoRead, status_code=status.HTTP_200_OK)
def update_todo(todo_id: int, data: TodoUpdate, service: TodoServiceDep):
    todo = service.update_todo(todo_id, data)
    if todo is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")
    return todo

@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(todo_id: int, service: TodoServiceDep):
    if not service.delete_todo(todo_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")

@router.delete("/", status_code=status.HTTP_204_NO_CONTENT)
def clear_todos(service: TodoServiceDep):
    service.clear_todos()