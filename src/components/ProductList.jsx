import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart, onViewDetails }) {
  if (products.length === 0) {
    return (
      <div className="container product-list">
        <p className="empty-message">No products found in this category.</p>
      </div>
    );
  }

  return (
    <div className="container product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          name={product.name}
          description={product.description}
          specification={product.specification}
          category={product.category}
          price={product.price}
          rating={product.rating}
          stock={product.stock}
          onAddToCart={(quantity) => onAddToCart(product, quantity)}
          onViewDetails={() => onViewDetails(product.id)}
        />
      ))}
    </div>
  );
}
