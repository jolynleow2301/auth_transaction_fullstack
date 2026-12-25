import { useState } from "react";

export default function TransactionForm({ onCreate }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [transactionType, setTransactionType] = useState("DEBIT");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onCreate({
      description,
      amount: parseFloat(amount),
      transaction_type: transactionType,
    });
    if (success) {
      setDescription(""); // set it back to original
      setAmount(""); // set it back to original
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: 8, marginBottom: 20 }}
    >
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select
        value={transactionType}
        onChange={(e) => setTransactionType(e.target.value)}
      >
        <option value="DEBIT">DEBIT</option>
        <option value="CREDIT">CREDIT</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
}
