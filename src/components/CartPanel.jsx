import CartItem from "./CartItem";

export default function CartPanel({ open, cart, onClose, onIncrease, onDecrease, onRemove }) {
  const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  return (
    <aside className={`cart-panel ${open ? "open" : ""}`}>
      <div className="cart-header">
        <h2 className="cart-title">Shopping Cart</h2>
        <button className="cart-close-btn" onClick={onClose}>Close</button>
      </div>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem key={item.id} item={item} onIncrease={onIncrease} onDecrease={onDecrease} onRemove={onRemove} />
          ))}

          <div style={{ marginTop: 12 }}>
            <div style={{ textAlign: "right" }}>Items: {cart.reduce((s, it) => s + it.quantity, 0)}</div>
            <div style={{ textAlign: "right" }}>Subtotal: ₱{subtotal}</div>
            <div style={{ textAlign: "right" }}>Tax (10%): ₱{tax}</div>
            <h3 className="total">Total: ₱{total}</h3>
          </div>
        </>
      )}
    </aside>
  );
}
