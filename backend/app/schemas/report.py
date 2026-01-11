from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel

class ReportBase(BaseModel):
    title: str
    type: str
    content_summary: Optional[str] = None

class ReportCreate(ReportBase):
    pass

class Report(ReportBase):
    id: int
    status: str
    generated_at: datetime
    file_url: Optional[str] = None
    owner_id: int

    class Config:
        from_attributes = True
