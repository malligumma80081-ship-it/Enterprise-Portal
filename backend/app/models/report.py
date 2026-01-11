from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.models.base import Base

class Report(Base):
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True)
    type = Column(String(100))
    status = Column(String(50), default="Pending") # Pending, Generated, Failed
    generated_at = Column(DateTime, default=datetime.utcnow)
    file_url = Column(String(500), nullable=True)
    content_summary = Column(Text, nullable=True)
    
    owner_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    owner = relationship("User", back_populates="reports")
