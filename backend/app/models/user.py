from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.orm import relationship
from app.models.base import Base

class User(Base):
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), index=True)
    is_active = Column(Boolean(), default=True)
    is_superuser = Column(Boolean(), default=False)
    role = Column(String(50), default="user")
    
    # Preferences
    is_2fa_enabled = Column(Boolean(), default=False)
    phone_number = Column(String(20), nullable=True)
    receive_emails = Column(Boolean(), default=True)
    receive_sms = Column(Boolean(), default=False)
    receive_weekly_summary = Column(Boolean(), default=True)
    
    jobs = relationship("Job", back_populates="owner")
    api_keys = relationship("ApiKey", back_populates="user")
    notifications = relationship("Notification", back_populates="user")
    reports = relationship("Report", back_populates="owner")
