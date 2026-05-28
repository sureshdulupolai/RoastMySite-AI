# app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

# Import database models to register metadata
from app.database.base import Base
from app.database.session import engine
from app.models.user import User  # Essential to register User model before create_all
from app.models.report import Report  # Essential to register Report model before create_all

# Import API routes
from app.routes.auth import router as auth_router
from app.routes.reports import router as reports_router
from app.core.limiter import limiter

# Cryptographically build database tables on application initialization
Base.metadata.create_all(bind=engine)

# Initialize FastAPI App
app = FastAPI(
    title="RoastMySite AI — Secure Backend API",
    description="Professional enterprise backend API with robust JWT and Google SSO OAuth protections.",
    version="1.0.0"
)

# Register slowapi rate limiter state and exception handler
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# Configure strict CORS for browser security
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Wire up routers with proper prefix matching Axios client configuration
app.include_router(auth_router, prefix="/api")
app.include_router(reports_router, prefix="/api")

@app.get("/")
async def root():
    return {
        "status": "online",
        "service": "RoastMySite AI Backend",
        "message": "Security Shield active. Endpoints ready."
    }