from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

class TodoCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    text: str = Field(min_length=1, max_length=255)

class TodoUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    text: str | None = Field(default=None, min_length=1, max_length=255)
    completed: bool | None = None

class TodoRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    text: str
    completed: bool
    owner_id: str
    created_at: datetime
    updated_at: datetime
