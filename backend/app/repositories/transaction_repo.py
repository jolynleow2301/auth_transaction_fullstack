from app.database import get_db


def get_all_by_user(user_id):
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, description, amount, transaction_type, created_at FROM transactions WHERE user_id = %s ORDER BY id DESC",
                (user_id,),
            )
            return cur.fetchall()
    finally:
        conn.close()


def create(user_id, description, amount, transaction_type):
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO transactions (user_id, description, amount, transaction_type) VALUES (%s, %s, %s, %s)",
                (user_id, description, amount, transaction_type),
            )
            new_id = cur.lastrowid
        conn.commit()
        return new_id
    finally:
        conn.close()


def update(transaction_id, user_id, description, amount):
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "UPDATE transactions SET description = %s, amount = %s WHERE id = %s AND user_id = %s",
                (description, amount, transaction_id, user_id),
            )
            updated = (
                cur.rowcount
            )  # returns the num of rows affected by the update statement, 1 if transaction matching WHERE clause was found and updated, otherwise 0
        conn.commit()
        return updated
    finally:
        conn.close()


def delete(transaction_id, user_id):
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "DELETE FROM transactions WHERE id = %s AND user_id = %s",
                (transaction_id, user_id),
            )
            deleted = cur.rowcount
        conn.commit()
        return deleted
    finally:
        conn.close()
