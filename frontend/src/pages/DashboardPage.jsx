import { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../api/transactionApi";

export default function DashboardPage({ onLogout }) {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTransactions = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getTransactions();
      setTransactions(res.data);
    } catch (err) {
      if (err.response?.status == 401) {
        onLogout();
      } else {
        setError(err.response?.data?.error || "Failed to load transactions");
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleCreate = async (payload) => {
    setError("");
    try {
      await createTransaction(payload);
      fetchTransactions();
      return true;
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add transaction");
      return false;
    }
  };

  const handleEdit = async (transaction) => {
    const newDesc = window.prompt("New description:", transaction.description);
    const newAmount = window.prompt("New amount:", transaction.amount);
    if (!newDesc || !newAmount) return;

    setError("");
    try {
      await updateTransaction(transaction.id, {
        description: newDesc,
        amount: parseFloat(newAmount),
      });
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.error || "Update failed");
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteTransaction(id);
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.error || "Delete failed");
    }
  };

  return (
    <div
      style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>My Wallet Ledger</h2>
        <button onClick={onLogout}>Logout</button>
      </div>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <TransactionForm onCreate={handleCreate} />
      <TransactionList
        transactions={transactions}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
