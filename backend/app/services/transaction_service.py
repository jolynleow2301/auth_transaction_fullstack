from app.repositories import transaction_repo


def list_transactions(user_id):
    rows = transaction_repo.get_all_by_user(user_id)
    for r in rows:
        r["amount"] = float(r["amount"])
    return rows, 200


def create_transaction(user_id, data):
    description = (data.get("description") or "").strip()
    amount = data.get("amount")
    transaction_type = data.get("transaction_type", "DEBIT")

    if not description or amount is None or transaction_type not in ["CREDIT", "DEBIT"]:
        return {"error": "Invalid transaction payload"}, 400

    new_id = transaction_repo.create(user_id, description, amount, transaction_type)
    return {"id": new_id, "message": "Transaction created"}, 201


def update_transaction(transaction_id, user_id, data):
    description = (data.get("description") or "").strip()
    amount = data.get("amount")

    if not description or amount is None:
        return {"error": "Description and amount are required"}, 400

    updated = transaction_repo.update(transaction_id, user_id, description, amount)

    if updated == 0:
        return {"error": "Transaction not found"}, 404

    return {"message": "Transaction updated"}, 200


def delete_transaction(transaction_id, user_id):
    deleted = transaction_repo.delete(transaction_id, user_id)
    if deleted == 0:
        return {"error": "Transaction not found"}, 404
    return {"message": "Transaction deleted"}, 200
