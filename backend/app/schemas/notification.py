from typing import Optional
from datetime import datetime
from pydantic import BaseModel

class NotificationBase(BaseModel):
    title: str
    message: str
    type: str = "INFO"

class NotificationCreate(NotificationBase):
    user_id: int

class NotificationUpdate(BaseModel):
    is_read: Optional[bool] = None

class Notification(NotificationBase):
    id: int
    is_read: bool
    read_at: Optional[str] = None
    user_id: int
    createdAt: datetime
    updatedAt: datetime
    is_deleted: bool

    class Config:
        from_attributes = True
