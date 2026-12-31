from flask import Blueprint, request, jsonify, session
from app.services import auth_service
from app.utils.auth_guard import login_required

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
    if status == 200:
        session.clear()
        session.permanent = True
        session["user_id"] = body["id"]
    return jsonify(body), status


@auth_bp.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out"}), 200


@auth_bp.route("/me", methods=["GET"])
@login_required
def me():
    return jsonify({"user_id": session["user_id"]}), 200
