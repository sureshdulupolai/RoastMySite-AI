# app/models/user.py

import uuid

from sqlalchemy import Column, String, Boolean, Integer, DateTime
from sqlalchemy.sql import func

from app.database.base import Base

class User(Base):
    __tablename__ = "users"

    id = Column(
        String,
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    name = Column(String, nullable=False)

    email = Column(String, unique=True, nullable=False)

    # Hashed password for email auth, nullable for Google OAuth SSO users
    password = Column(String, nullable=True)

    google_id = Column(String, nullable=True)

    avatar = Column(String, nullable=True)

    auth_provider = Column(String, default="email")  # "email" or "google"

    is_email_verified = Column(Boolean, default=False)

    connected_google_account = Column(Boolean, default=False)

    credits_remaining = Column(Integer, default=3)
    
    credit_usage = Column(Integer, default=0)
    
    credit_limit = Column(Integer, default=25)

    api_key = Column(String, nullable=True)

    is_premium = Column(Boolean, default=False)

    role = Column(String, default="user")  # "user", "admin", etc.

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
