# app/core/limiter.py

from slowapi import Limiter
from slowapi.util import get_remote_address

# Setup global slowapi rate limiter based on remote client IP address
limiter = Limiter(key_func=get_remote_address)
