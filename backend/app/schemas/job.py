from typing import Optional, Dict, Any
from datetime import datetime
from pydantic import BaseModel
from enum import Enum

class JobStatus(str, Enum):
    PENDING = "PENDING"
    RUNNING = "RUNNING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"

class JobBase(BaseModel):
    name: str
    type: str
    payload: Optional[str] = None

class JobCreate(JobBase):
    pass

class JobUpdate(BaseModel):
    name: Optional[str] = None
    payload: Optional[str] = None
    status: Optional[JobStatus] = None
    result: Optional[str] = None

class Job(JobBase):
    id: int
    status: JobStatus
    result: Optional[str] = None
    owner_id: Optional[int] = None
    createdAt: datetime
    updatedAt: datetime
    is_deleted: bool

    class Config:
        from_attributes = True
