# app/core/config.py

from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./roastmysite.db"
    
    # Security Configuration
    JWT_SECRET_KEY: str = "super_secure_secret_key_change_me_in_production_1234567890"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours
    
    # Google OAuth Configuration
    GOOGLE_CLIENT_ID: str = ""
    
    # Gemini AI Configuration
    GEMINI_API_KEY: str = ""

    # Security Admin Role configuration
    ADMIN_SECRET_KEY: str = "super_secret_admin_code_2026"

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
