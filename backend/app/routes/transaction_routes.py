from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from app.services import transaction_service

transaction_bp = Blueprint("transactions", __name__, url_prefix="/api")


@transaction_bp.route("/transactions", methods=["GET"])
@jwt_required()
def list_transactions():
    user_id = int(get_jwt_identity())
    body, status = transaction_service.list_transactions(user_id)
    return jsonify(body), status


@transaction_bp.route("/transactions", methods=["POST"])
@jwt_required()
def create_transaction():
    user_id = int(get_jwt_identity())
    data = request.get_json() or {}
    body, status = transaction_service.create_transaction(user_id, data)
    return jsonify(body), status


@transaction_bp.route("/transactions/<int:transaction_id>", methods=["PUT"])
@jwt_required()
def update_transaction(transaction_id):
    user_id = int(get_jwt_identity())
    data = request.get_json() or {}
    body, status = transaction_service.update_transaction(transaction_id, user_id, data)
    return jsonify(body), status


@transaction_bp.route("/transactions/<int:transaction_id>", methods=["DELETE"])
@jwt_required()
def delete_transaction(transaction_id):
    user_id = int(get_jwt_identity())
    body, status = transaction_service.delete_transaction(transaction_id, user_id)
    return jsonify(body), status
