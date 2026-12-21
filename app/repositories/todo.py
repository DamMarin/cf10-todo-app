from typing import Any

from sqlalchemy import select, delete
from sqlalchemy.orm import Session

from app.models.todo import Todo


class TodoRepository:
    def __init__(self, session: Session) -> None:
        self.session = session

    def get_all(self) -> list[Todo]:
        query = select(Todo).order_by(Todo.id)
        return list(self.session.scalars(query))

    def get_by_owner(self, owner_id: str) -> list[Todo]:
        query = select(Todo).where(Todo.owner_id == owner_id).order_by(Todo.id)
        return list(self.session.scalars(query))

    def get_by_id(self, todo_id: int) -> Todo | None:
        return self.session.get(Todo, todo_id)

    def create(self, todo: Todo) -> Todo:
        self.session.add(todo)
        self.session.commit()
        self.session.refresh(todo)
        return todo

    def update(self, todo: Todo, values: dict[str, Any]) -> Todo:
        for field, value in values.items():
            setattr(todo, field, value)
        self.session.commit()
        self.session.refresh(todo)
        return todo

    def delete(self, todo: Todo) -> None:
        self.session.delete(todo)
        self.session.commit()

    def delete_by_owner(self, owner_id: str) -> None:
        self.session.execute(delete(Todo).where(Todo.owner_id == owner_id))
        self.session.commit()
