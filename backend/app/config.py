import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()


class Config:
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")
    FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")

    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    JWT_TOKEN_LOCATION = ["cookies"]
    JWT_COOKIE_HTTPONLY = True  # Blocks JavaScript from reading the JWT (XSS defense)
    JWT_COOKIE_SAMESITE = "Lax"  # Blocks cross-site cookie sending on standard requests
    JWT_COOKIE_SECURE = False  # Set to True in production (HTTPS only)
    JWT_COOKIE_CSRF_PROTECT = True  # Requires X-CSRF-TOKEN header on POST/PUT/DELETE

    DB_HOST = os.getenv("DB_HOST")
    DB_USER = os.getenv("DB_USER")
    DB_PASSWORD = os.getenv("DB_PASSWORD")
    DB_NAME = os.getenv("DB_NAME")
