from pydantic import BaseModel

class CurrentUser(BaseModel):
    id: str
    permissions: list[str]

    def can(self, permission: str) -> bool:
        return permission in self.permissions
