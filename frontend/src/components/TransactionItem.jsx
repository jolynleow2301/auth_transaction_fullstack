export default function TransactionItem({ transaction, onEdit, onDelete }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 0",
        borderBottom: "1px solid #ddd",
      }}
    >
      <span>
        <strong>{transaction.type}</strong> - {transaction.description} ($
        {Number(transaction.amount).toFixed(2)})
      </span>
      <span>
        <button onClick={() => onEdit(transaction)} style={{ marginRight: 6 }}>
          Edit
        </button>
        <button onClick={() => onDelete(transaction.id)}>Delete</button>
      </span>
    </li>
  );
}
