import TransactionItem from "./TransactionItem";

export default function TransactionList({
  transactions,
  loading,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return <p>Loading...</p>;
  }
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
