from flask import Blueprint, request, jsonify, session
from flask_jwt_extended import jwt_required, get_jwt_identity

from app.services import transaction_service
from app.utils.auth_guard import login_required

transaction_bp = Blueprint("transactions", __name__, url_prefix="/api")


@transaction_bp.route("/transactions", methods=["GET"])
@login_required
def list_transactions():
    user_id = session["user_id"]
    body, status = transaction_service.list_transactions(user_id)
    return jsonify(body), status


@transaction_bp.route("/transactions", methods=["POST"])
@login_required
def create_transaction():
    user_id = session["user_id"]
    data = request.get_json() or {}
    body, status = transaction_service.create_transaction(user_id, data)
    return jsonify(body), status


@transaction_bp.route("/transactions/<int:transaction_id>", methods=["PUT"])
@login_required
def update_transaction(transaction_id):
    user_id = session["user_id"]
    data = request.get_json() or {}
    body, status = transaction_service.update_transaction(transaction_id, user_id, data)
    return jsonify(body), status


@transaction_bp.route("/transactions/<int:transaction_id>", methods=["DELETE"])
@login_required
def delete_transaction(transaction_id):
    user_id = session["user_id"]
    body, status = transaction_service.delete_transaction(transaction_id, user_id)
    return jsonify(body), status
