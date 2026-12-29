import pymysql
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash, check_password_hash

from app.repositories import user_repo


def register_user(email, password):
    email = (email or "").strip().lower()
    password = password or ""

    if not email or len(password) < 6:
        return {"error": "Valid email and password (6+ chars) required"}, 400

    pw_hash = generate_password_hash(password)

    try:
        user_repo.create_user(email, pw_hash)
        return {"message": "User registered"}, 201
    except pymysql.err.IntegrityError:
        return {"error": "Email already exists"}, 409


def login_user(email, password):
    email = (email or "").strip().lower()
    password = password or ""

    user = user_repo.get_user_by_email(email)
    if not user or not check_password_hash(user["password_hash"], password):
        return {"error": "Invalid email or password"}, 401

    token = create_access_token(identity=str(user["id"]))
    return {"access_token": token, "email": user["email"]}, 200
