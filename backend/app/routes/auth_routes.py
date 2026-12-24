from flask import Blueprint, request, jsonify
from app.services import auth_service

auth_bp = Blueprint("auth", __name__, url_prefix="/api")


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json() or {}
    body, status = auth_service.register_user(data.get("email"), data.get("password"))
    return jsonify(body), status


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    body, status = auth_service.login_user(data.get("email"), data.get("password"))
    return jsonify(body), status
