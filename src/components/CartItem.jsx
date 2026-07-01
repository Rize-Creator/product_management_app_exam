
export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <img src={item.image} alt={item.name} style={{ width: 60, height: 48, objectFit: "cover", border: "2px solid #ddd" }} />
        <div>
          <strong>{item.name}</strong>
          <div style={{ fontSize: 13, color: "#555" }}>{item.category}</div>
          <div style={{ fontSize: 14 }}>₱{item.price} each</div>
        </div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div className="controls">
          <button onClick={() => onDecrease(item.id)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => onIncrease(item.id)}>+</button>
        </div>
        <div style={{ marginTop: 8 }}>
          <div>Subtotal: ₱{item.price * item.quantity}</div>
          <button className="delete-btn" onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      </div>
    </div>
  );
}
