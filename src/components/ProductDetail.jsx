import { useState } from "react";

const LOW_STOCK_THRESHOLD = 5;

export default function ProductDetail({ product, onAddToCart, onBack }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="detail-page">
        <p>Product not found.</p>
        <button className="back-btn" onClick={onBack}>
          ← Back to Products
        </button>
      </div>
    );
  }

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock < LOW_STOCK_THRESHOLD;
  const subtotal = product.price * quantity;

  const increaseQuantity = () => {
    setQuantity((q) => (q < product.stock ? q + 1 : q));
  };

  const decreaseQuantity = () => {
    setQuantity((q) => (q > 1 ? q - 1 : q));
  };

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="detail-content">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
          {isOutOfStock && <span className="badge badge-out">Out of Stock</span>}
          {!isOutOfStock && isLowStock && <span className="badge badge-low">Low Stock</span>}
        </div>

        <div className="detail-info">
          <h2>{product.name}</h2>
          <p className="detail-category">Category: {product.category}</p>
          <p className="detail-rating">Rating: {product.rating}</p>
          <p className="detail-price">₱{product.price}</p>

          <div className="detail-section">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="detail-section">
            <h3>Specification</h3>
            <p>{product.specification || "No specification provided."}</p>
          </div>

          <div className="detail-section">
            <h3>Availability</h3>
            <p>{isOutOfStock ? "Currently unavailable" : `${product.stock} in stock`}</p>
          </div>

          {!isOutOfStock ? (
            <>
              <div className="quantity-controls">
                <button onClick={decreaseQuantity} disabled={quantity <= 1}>
                  -
                </button>

                <span>{quantity}</span>

                <button onClick={increaseQuantity} disabled={quantity >= product.stock}>
                  +
                </button>
              </div>

              <p className="subtotal-line">
                <strong>Subtotal:</strong> ₱{subtotal}
              </p>

              <button className="add-btn" onClick={() => onAddToCart(product, quantity)}>
                🛒 Add to Cart
              </button>
            </>
          ) : (
            <button className="add-btn" disabled>
              Unavailable
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
