
export default function Navbar({ storeName, logo, cartQuantity, onToggleCart, disabled, onGoHome, onAddProduct }) {
  return (
    <header className="page-header navbar">
      <div className="brand" onClick={onGoHome}>
        {logo ? (
          <img className="brand-logo" src={logo} alt={`${storeName} logo`} />
        ) : (
          <span className="brand-logo">😋</span>
        )}
        <h1>{storeName}</h1>
      </div>

      <div className="nav-actions">
        <button className="add-product-btn" onClick={onAddProduct}>
          + Add Product
        </button>
        <button className="cart-toggle-btn" onClick={onToggleCart} disabled={disabled}>
          🛒 Cart {cartQuantity > 0 ? `(${cartQuantity})` : ""}
        </button>
      </div>
    </header>
  );
}
