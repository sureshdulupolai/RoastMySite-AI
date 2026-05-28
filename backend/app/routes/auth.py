# app/routes/auth.py

from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.user import User
from app.schemas.user import (
    UserRegister, 
    UserLogin, 
    GoogleLogin, 
    UserResponse, 
    AuthResponse
)
from app.utils.security import (
    get_password_hash, 
    verify_password, 
    create_access_token, 
    decode_access_token
)
from app.services.google_auth import verify_google_id_token
from app.core.limiter import limiter
from app.core.config import settings

# Define the APIRouter for Auth
router = APIRouter(prefix="/auth", tags=["Authentication"])

# HTTP Bearer security scheme for token parsing
security_scheme = HTTPBearer(auto_error=False)

def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security_scheme),
    db: Session = Depends(get_db)
) -> User:
    """
    Dependency to authenticate and fetch the currently logged-in user from the JWT.
    """
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token is missing. Please log in."
        )
    
    token = credentials.credentials
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Your session has expired or is invalid. Please log in again."
        )
    
    email = payload.get("sub")
    if not email:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session token payload is malformed."
        )
    
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="The user associated with this token does not exist."
        )
    
    return user


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_200_OK)
@limiter.limit("5/minute")
async def register(
    request: Request,
    user_in: UserRegister,
    db: Session = Depends(get_db)
):
    """
    Register a new user using local email and password.
    Password is securely hashed before database saving.
    """
    # Prevent duplicate emails
    existing_user = db.query(User).filter(User.email == user_in.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists."
        )
    
    # Validate Admin secret key if trying to sign up as Admin
    target_role = "user"
    if user_in.role == "admin":
        if not user_in.secret_key or user_in.secret_key != settings.ADMIN_SECRET_KEY:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Invalid or missing admin registration secret key."
            )
        target_role = "admin"

    # Hash password securely
    hashed_password = get_password_hash(user_in.password)
    
    # Generate a beautiful default adventurer avatar
    avatar_seed = user_in.name.lower().replace(" ", "-")
    avatar_url = f"https://api.dicebear.com/7.x/adventurer/svg?seed={avatar_seed}"
    
    # Create new User model record
    new_user = User(
        name=user_in.name,
        email=user_in.email,
        password=hashed_password,
        avatar=avatar_url,
        auth_provider="email",
        connected_google_account=False,
        credit_usage=0,
        credit_limit=25,
        credits_remaining=25,
        role=target_role
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # Issue JWT session token
    access_token = create_access_token(data={"sub": new_user.email})
    
    # Build exact matching response payload
    user_res = UserResponse(
        id=new_user.id,
        name=new_user.name,
        email=new_user.email,
        role=new_user.role,
        avatar=new_user.avatar,
        creditUsage=new_user.credit_usage,
        creditLimit=new_user.credit_limit,
        connectedGoogleAccount=new_user.connected_google_account
    )
    
    return AuthResponse(token=access_token, user=user_res)


@router.post("/login", response_model=AuthResponse, status_code=status.HTTP_200_OK)
@limiter.limit("10/minute")
async def login(
    request: Request,
    credentials: UserLogin,
    db: Session = Depends(get_db)
):
    """
    Authenticate user via local email and password.
    """
    user = db.query(User).filter(User.email == credentials.email).first()
    if not user or not verify_password(credentials.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid email or password."
        )
    
    # Issue JWT session token
    access_token = create_access_token(data={"sub": user.email})
    
    # Return matched response
    user_res = UserResponse(
        id=user.id,
        name=user.name,
        email=user.email,
        role=user.role,
        avatar=user.avatar,
        creditUsage=user.credit_usage,
        creditLimit=user.credit_limit,
        connectedGoogleAccount=user.connected_google_account
    )
    
    return AuthResponse(token=access_token, user=user_res)


@router.post("/google-login", response_model=AuthResponse, status_code=status.HTTP_200_OK)
@limiter.limit("15/minute")
async def google_login(
    request: Request,
    payload: GoogleLogin,
    db: Session = Depends(get_db)
):
    """
    Authenticate/Sign Up users securely via Google OAuth Single Sign-On (SSO).
    Validates Google Token cryptographically on the server.
    """
    # Cryptographically verify the Google ID token
    google_profile = verify_google_id_token(payload.credential)
    if not google_profile:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Google credential or token signature."
        )
    
    email = google_profile["email"]
    name = google_profile["name"]
    avatar = google_profile["avatar"]
    google_id = google_profile["google_id"]
    
    # Check if a user with this email already exists
    user = db.query(User).filter(User.email == email).first()
    
    if user:
        # If requesting admin registration for an existing user account
        if payload.role == "admin" and user.role != "admin":
            if not payload.secret_key or payload.secret_key != settings.ADMIN_SECRET_KEY:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Invalid or missing admin registration secret key to promote this account."
                )
            user.role = "admin"
            
        # Link Google login credentials to user account
        user.connected_google_account = True
        if not user.google_id:
            user.google_id = google_id
        if not user.avatar and avatar:
            user.avatar = avatar
        
        db.commit()
        db.refresh(user)
    else:
        # Register new user dynamically
        target_role = "user"
        if payload.role == "admin":
            if not payload.secret_key or payload.secret_key != settings.ADMIN_SECRET_KEY:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Invalid or missing admin registration secret key."
                )
            target_role = "admin"
            
        avatar_seed = name.lower().replace(" ", "-")
        user = User(
            name=name,
            email=email,
            password=None,  # Google accounts do not have local passwords
            google_id=google_id,
            avatar=avatar or f"https://api.dicebear.com/7.x/adventurer/svg?seed={avatar_seed}",
            auth_provider="google",
            connected_google_account=True,
            credit_usage=0,
            credit_limit=25,
            credits_remaining=25,
            role=target_role
        )
        
        db.add(user)
        db.commit()
        db.refresh(user)
        
    # Issue JWT session token
    access_token = create_access_token(data={"sub": user.email})
    
    # Return formatted response
    user_res = UserResponse(
        id=user.id,
        name=user.name,
        email=user.email,
        role=user.role,
        avatar=user.avatar,
        creditUsage=user.credit_usage,
        creditLimit=user.credit_limit,
        connectedGoogleAccount=user.connected_google_account
    )
    
    return AuthResponse(token=access_token, user=user_res)


@router.get("/me", response_model=UserResponse, status_code=status.HTTP_200_OK)
async def get_me(
    current_user: User = Depends(get_current_user)
):
    """
    Fetch the active profile session of the logged-in user.
    """
    return UserResponse(
        id=current_user.id,
        name=current_user.name,
        email=current_user.email,
        role=current_user.role,
        avatar=current_user.avatar,
        creditUsage=current_user.credit_usage,
        creditLimit=current_user.credit_limit,
        connectedGoogleAccount=current_user.connected_google_account
    )


@router.get("/config")
async def get_auth_config():
    """
    Fetch public settings such as the Google Client ID dynamically for the frontend.
    """
    return {
        "googleClientId": settings.GOOGLE_CLIENT_ID
    }
