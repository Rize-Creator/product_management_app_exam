import { useState } from "react";

const LOW_STOCK_THRESHOLD = 5;

function ProductCard({
  image,
  name,
  description,
  specification,
  price,
  rating,
  category,
  stock,
  onAddToCart,
  onViewDetails,
}) {
  const [quantity, setQuantity] = useState(1);

  const isOutOfStock = stock === 0;
  const isLowStock = stock > 0 && stock < LOW_STOCK_THRESHOLD;
  const subtotal = price * quantity;

  const increaseQuantity = () => {
    setQuantity((q) => (q < stock ? q + 1 : q));
  };

  const decreaseQuantity = () => {
    setQuantity((q) => (q > 1 ? q - 1 : q));
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    onAddToCart(quantity);
  };

  return (
    <div className={`card ${isLowStock ? "low-stock" : ""} ${isOutOfStock ? "out-of-stock" : ""}`}>
      <div className="image-box" onClick={onViewDetails} style={{ cursor: "pointer" }}>
        <img src={image} alt={name} />
        {isOutOfStock && <span className="badge badge-out">Out of Stock</span>}
        {!isOutOfStock && isLowStock && <span className="badge badge-low">Low Stock</span>}
      </div>

      <div className="info">
        <p>
          <strong>Name:</strong>{" "}
          <button className="link-btn" onClick={onViewDetails}>
            {name}
          </button>
        </p>

        <p style={{ color: "#444" }}>{description}</p>

        <p>
          <strong>Category:</strong> {category}
        </p>

        <p style={{ color: "#444" }}>{specification}</p>

        <p>
          <strong>Price:</strong> ₱{price}
        </p>

        <p>
          <strong>Rating:</strong> {rating}
        </p>

        <p>
          <strong>Stock:</strong> {isOutOfStock ? "Out of stock" : stock}
        </p>
      </div>

      {!isOutOfStock ? (
        <>
          <div className="quantity-controls">
            <button onClick={decreaseQuantity} disabled={quantity <= 1}>
              -
            </button>

            <span>{quantity}</span>

            <button onClick={increaseQuantity} disabled={quantity >= stock}>
              +
            </button>
          </div>

          <p className="subtotal-line">
            <strong>Subtotal:</strong> ₱{subtotal}
          </p>

          <button className="add-btn" onClick={handleAddToCart}>
            🛒 Add to Cart
          </button>
        </>
      ) : (
        <button className="add-btn" disabled>
          Unavailable
        </button>
      )}
    </div>
  );
}

export default ProductCard;
