from app.models.todo import Todo
from app.repositories.todo import TodoRepository
from app.schemas.todo import TodoCreate, TodoUpdate
from app.schemas.user import CurrentUser

class TodoService:
    def __init__(self, repository: TodoRepository) -> None:
        self.repository = repository

    def get_todos(self, user: CurrentUser) -> list[Todo]:
        if user.can("todos:view-all"):
            return self.repository.get_all()
        return self.repository.get_by_owner(user.id)

    def get_todo(self, todo_id: int, user: CurrentUser) -> Todo | None:
        todo = self.repository.get_by_id(todo_id)
        if todo is None:
            return None
        if todo.owner_id == user.id or user.can("todos:view-all"):
            return todo
        return None

    def get_todo_to_change(self, todo_id: int, user: CurrentUser) -> Todo | None:
        todo = self.repository.get_by_id(todo_id)
        if todo is None:
            return None
        if todo.owner_id == user.id or user.can("todos:manage-all"):
            return todo
        return None

    def create_todo(self, data: TodoCreate, user: CurrentUser) -> Todo | None:
        todo = Todo(text=data.text, owner_id=user.id)
        return self.repository.create(todo)

    def update_todo(self, todo_id: int, data: TodoUpdate, user: CurrentUser) -> Todo | None:
        todo = self.get_todo_to_change(todo_id, user)
        if todo is None:
            return None
        values = data.model_dump(exclude_unset=True)
        return self.repository.update(todo, values)

    def delete_todo(self, todo_id: int, user: CurrentUser) -> bool:
        todo = self.get_todo_to_change(todo_id, user)
        if todo is None:
            return False
        self.repository.delete(todo)
        return True

    def clear_todos(self, user: CurrentUser) -> None:
        self.repository.delete_by_owner(user.id)