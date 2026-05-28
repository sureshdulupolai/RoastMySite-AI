# app/services/google_auth.py

import base64
import json
from typing import Optional
from google.oauth2 import id_token
from google.auth.transport import requests
from loguru import logger

from app.core.config import settings

def verify_google_id_token(token: str) -> Optional[dict]:
    """
    Cryptographically verify the Google OAuth2 ID Token (credential) received from the frontend.
    Checks signature, expiration, issuer, and validates the audience (GOOGLE_CLIENT_ID) to prevent spoofing.
    In local development (if GOOGLE_CLIENT_ID is standard placeholder), supports base64 fallback.
    """
    is_placeholder = (
        not settings.GOOGLE_CLIENT_ID 
        or "your-google-oauth-client-id" in settings.GOOGLE_CLIENT_ID
    )
    
    # 1. Attempt official Google cryptographic ID token verification
    try:
        request_transport = requests.Request()
        audience = settings.GOOGLE_CLIENT_ID if not is_placeholder else None
        
        idinfo = id_token.verify_oauth2_token(
            token, 
            request_transport, 
            audience=audience
        )
        
        # Verify issuer claim
        if idinfo.get('iss') in ['accounts.google.com', 'https://accounts.google.com']:
            return {
                "google_id": idinfo.get("sub"),
                "email": idinfo.get("email"),
                "name": idinfo.get("name"),
                "avatar": idinfo.get("picture"),
                "email_verified": idinfo.get("email_verified", False)
            }
    except Exception as crypt_err:
        logger.debug(f"Official Google verification skipped or failed: {crypt_err}")
        
    # 2. Fall back to base64 mock parsing only in local development placeholder mode
    if is_placeholder:
        try:
            # Decode the base64-encoded frontend mock Google account JSON payload
            decoded_bytes = base64.b64decode(token)
            mock_profile = json.loads(decoded_bytes.decode('utf-8'))
            
            if "email" in mock_profile and "name" in mock_profile:
                logger.warning(
                    f"DEVELOPMENT MODE: Accepting mock base64 Google profile for '{mock_profile['email']}'."
                )
                return {
                    "google_id": f"mock-google-id-{abs(hash(mock_profile['email']))}",
                    "email": mock_profile["email"],
                    "name": mock_profile["name"],
                    "avatar": mock_profile.get("avatar"),
                    "email_verified": True
                }
        except Exception as mock_err:
            logger.error(f"Failed to parse development mock Google credential: {mock_err}")
            
    logger.error("Google Token Verification failed completely.")
    return None
