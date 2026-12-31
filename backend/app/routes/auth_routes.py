from flask import Blueprint, request, jsonify, make_response
from flask_jwt_extended import (
    set_access_cookies,
    unset_jwt_cookies,
    jwt_required,
    get_jwt_identity,
)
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
    if status != 200:
        return jsonify(body), status
    token = body.pop("access_token")  # Remove JWT from JSON response body
    resp = make_response(jsonify(body), status)
    set_access_cookies(resp, token)
    return resp


@auth_bp.route("/logout", methods=["POST"])
def logout():
    resp = make_response(jsonify({"message": "Logged out"}), 200)
    unset_jwt_cookies(resp)
    return resp


@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def me():
    return jsonify({"user_id": int(get_jwt_identity())}), 200
