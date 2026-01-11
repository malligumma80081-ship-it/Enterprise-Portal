from typing import Optional
from datetime import datetime
from pydantic import BaseModel

class ApiKeyBase(BaseModel):
    name: str
    scopes: Optional[str] = ""
    expires_at: Optional[datetime] = None

class ApiKeyCreate(ApiKeyBase):
    user_id: int

class ApiKeyUpdate(BaseModel):
    is_active: Optional[bool] = None
    name: Optional[str] = None

class ApiKey(ApiKeyBase):
    id: int
    prefix: str
    is_active: bool
    last_used_at: Optional[datetime] = None
    user_id: int
    createdAt: datetime
    updatedAt: datetime
    is_deleted: bool

    class Config:
        from_attributes = True
