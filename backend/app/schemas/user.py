# app/schemas/user.py

from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class UserRegister(BaseModel):
    """
    Validation schema for local email/password registration requests.
    """
    name: str = Field(..., min_length=2, max_length=100, description="User's full name")
    email: EmailStr = Field(..., description="Valid unique email address")
    password: str = Field(..., min_length=6, max_length=100, description="Plaintext password (min 6 chars)")
    role: str = Field(default="user", description="Target account role (user or admin)")
    secret_key: Optional[str] = Field(default=None, description="Secret validation key required for admin role registration")

class UserLogin(BaseModel):
    """
    Validation schema for local email/password login requests.
    """
    email: EmailStr = Field(..., description="User email address")
    password: str = Field(..., description="Plaintext password")

class GoogleLogin(BaseModel):
    """
    Validation schema for Google SSO ID Token verification request.
    """
    credential: str = Field(..., description="Google OAuth2 ID Token credential string")
    role: str = Field(default="user", description="Target account role (user or admin)")
    secret_key: Optional[str] = Field(default=None, description="Secret validation key required for admin role registration")

class UserResponse(BaseModel):
    """
    SaaS dashboard user details response payload.
    Maps Python snake_case DB columns to the React frontend camelCase properties.
    """
    id: str
    name: str
    email: str
    role: str
    avatar: Optional[str] = None
    creditUsage: int = Field(default=0, alias="creditUsage")
    creditLimit: int = Field(default=25, alias="creditLimit")
    connectedGoogleAccount: bool = Field(default=False, alias="connectedGoogleAccount")

    class Config:
        from_attributes = True
        populate_by_name = True

class AuthResponse(BaseModel):
    """
    JWT Token & User Session response model.
    """
    token: str
    user: UserResponse
