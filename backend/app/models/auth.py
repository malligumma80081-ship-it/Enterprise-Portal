from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from app.models.base import Base
from datetime import datetime

class ApiKey(Base):
    id = Column(Integer, primary_key=True, index=True)
    key_hash = Column(String(255), unique=True, index=True, nullable=False) # Store hashed key only
    prefix = Column(String(10), nullable=False) # To show user which key it is
    name = Column(String(50), nullable=False) # e.g., "Mobile App", "Reporting Service"
    is_active = Column(Boolean, default=True)
    expires_at = Column(DateTime, nullable=True)
    last_used_at = Column(DateTime, nullable=True)
    scopes = Column(String(255), default="") # Comma-separated scopes e.g. "jobs:read,users:write"
    
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    user = relationship("User", back_populates="api_keys")
