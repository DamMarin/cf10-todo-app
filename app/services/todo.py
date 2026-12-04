from app.models.todo import Todo
from app.repositories.todo import TodoRepository
from app.schemas.todo import TodoCreate, TodoUpdate

class TodoService:
    def __init__(self, repository: TodoRepository) -> None:
        self.repository = repository

    def get_todos(self) -> list[Todo]:
        return self.repository.get_all()

    def get_todo(self, todo_id: int) -> Todo | None:
        return self.repository.get_by_id(todo_id)

    def create_todo(self, data: TodoCreate) -> Todo | None:
        todo = Todo(text=data.text)
        return self.repository.create(todo)

    def update_todo(self, todo_id: int, data: TodoUpdate) -> Todo | None:
        todo = self.repository.get_by_id(todo_id)
        if todo is None:
            return None
        values = data.model_dump(exclude_unset=True)
        return self.repository.update(todo, values)

    def delete_todo(self, todo_id: int) -> bool:
        todo = self.repository.get_by_id(todo_id)
        if todo is None:
            return False
        self.repository.delete(todo)
        return True

    def clear_todos(self) -> None:
        self.repository.delete_all()