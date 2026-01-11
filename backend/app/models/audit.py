from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import Base

class AuditLog(Base):
    id = Column(Integer, primary_key=True, index=True)
    action = Column(String(50), nullable=False, index=True) # e.g., CREATE, UPDATE, DELETE, LOGIN
    resource_type = Column(String(50), nullable=False) # e.g., USER, JOB, API_KEY
    resource_id = Column(String(50), nullable=True) # ID of the affected resource
    details = Column(Text, nullable=True) # JSON details of the change
    ip_address = Column(String(45), nullable=True) # IPv4 or IPv6
    
    user_id = Column(Integer, ForeignKey("user.id"), nullable=True)
    user = relationship("User")
