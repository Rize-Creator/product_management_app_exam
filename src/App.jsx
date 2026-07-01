import { useState, useMemo } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import AddProductForm from "./components/AddProductForm";
import CartPanel from "./components/CartPanel";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    image: "https://assets.bonappetit.com/photos/5d1cb1880813410008e914fc/master/pass/Print-Summer-Smash-Burger.jpg",
    name: "Burger",
    description: "Juicy beef patty with lettuce, tomato and house sauce.",
    specification: "250g patty, sesame bun, contains gluten and dairy.",
    price: 129,
    rating: "4.8 ★",
    category: "Main",
    stock: 12,
  },
  {
    id: 2,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Pizza-3007395.jpg",
    name: "Pizza",
    description: "Classic margherita with fresh basil and buffalo mozzarella.",
    specification: "12-inch, thin crust, contains gluten and dairy.",
    price: 250,
    rating: "4.9 ★",
    category: "Main",
    stock: 8,
  },
  {
    id: 3,
    image: "https://www.recipetineats.com/tachyon/2022/09/Fries-with-rosemary-salt_1.jpg",
    name: "Crispy Fries",
    description: "Golden fries seasoned with sea salt.",
    specification: "200g serving, cooked in vegetable oil.",
    price: 79,
    rating: "4.7 ★",
    category: "Sides",
    stock: 4,
  },
  {
    id: 4,
    image:
      "https://www.seriouseats.com/thmb/roWy6_ty7pfbvTQ4q2E9kXpyoMk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20260203-SEA-MatejaZviroticAndrijanic-MisoandCaramelWings-06-20efc21a24604633b0feb84a320f7801.jpg",
    name: "Chicken Wings",
    description: "Spicy buffalo wings with blue cheese dip.",
    specification: "8 pieces, contains dairy, medium spice level.",
    price: 199,
    rating: "4.6 ★",
    category: "Main",
    stock: 15,
  },
  {
    id: 5,
    image: "https://playswellwithbutter.com/wp-content/uploads/2024/06/Charred-Sweet-Corn-Caesar-Salad-12.jpg",
    name: "Caesar Salad",
    description: "Crisp romaine with parmesan and creamy dressing.",
    specification: "350g serving, contains dairy and egg.",
    price: 149,
    rating: "4.5 ★",
    category: "Salads",
    stock: 2,
  },
  {
    id: 6,
    image: "https://honest-food.net/wp-content/uploads/2012/07/classic-fish-and-chips-1200.jpg",
    name: "Fish & Chips",
    description: "Beer-battered fish and hand-cut chips.",
    specification: "1 fillet + fries, contains gluten and fish.",
    price: 219,
    rating: "4.4 ★",
    category: "Main",
    stock: 10,
  },
  {
    id: 7,
    image: "https://www.recipeworkbook.com/wp-content/uploads/2021/09/onion-rings3-500x500.jpg",
    name: "Onion Rings",
    description: "Crispy beer-battered onion rings.",
    specification: "180g serving, contains gluten.",
    price: 89,
    rating: "4.3 ★",
    category: "Sides",
    stock: 3,
  },
  {
    id: 8,
    image: "https://www.modernhoney.com/wp-content/uploads/2024/01/Best-Chocolate-Cake-2-crop-scaled.jpg",
    name: "Chocolate Cake",
    description: "Rich chocolate layer cake with ganache.",
    specification: "1 slice, contains gluten, dairy and egg.",
    price: 129,
    rating: "4.9 ★",
    category: "Desserts",
    stock: 20,
  },
  {
    id: 9,
    image:
      "https://images.squarespace-cdn.com/content/v1/5782fa212e69cfb0b30967f8/bf72d3fe-2efa-45b4-97d7-f1602192fbf3/Iced+Tea+with+lemon+Juice.jpeg",
    name: "Iced Tea",
    description: "Refreshing lemon iced tea.",
    specification: "500ml, served cold.",
    price: 49,
    rating: "4.2 ★",
    category: "Drinks",
    stock: 0,
  },
  {
    id: 10,
    image: "https://www.tasteofhome.com/wp-content/uploads/2025/06/EXPS_TOHD25_106657_ChristineMa_3.jpg",
    name: "Veggie Wrap",
    description: "Grilled veggies wrapped in a soft tortilla.",
    specification: "1 wrap, vegetarian, contains gluten.",
    price: 139,
    rating: "4.4 ★",
    category: "Main",
    stock: 9,
  },
];

function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );
  const productCategories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products]
  );

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // "list" | "detail" | "add"
  const [view, setView] = useState("list");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleCart = () => setCartOpen((o) => !o);

  const goHome = () => {
    setView("list");
    setSelectedProductId(null);
  };

  const goToAddProduct = () => setView("add");

  const viewProductDetails = (id) => {
    setSelectedProductId(id);
    setView("detail");
  };

  const addToCart = (product, quantity) => {
    const availableStock = products.find((p) => p.id === product.id)?.stock ?? 0;
    if (availableStock < quantity) return;

    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, stock: Math.max(0, p.stock - quantity) } : p))
    );

    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        return prev.map((it) => (it.id === product.id ? { ...it, quantity: it.quantity + quantity } : it));
      }
      return [...prev, { ...product, quantity }];
    });
    setCartOpen(true);
  };

  const increaseQty = (id) => {
    const cartItem = cart.find((item) => item.id === id);
    if (!cartItem) return;

    const availableStock = products.find((p) => p.id === id)?.stock ?? 0;
    if (availableStock <= 0) return;

    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: p.stock - 1 } : p)));
    setCart((prev) => prev.map((it) => (it.id === id ? { ...it, quantity: it.quantity + 1 } : it)));
  };

  const decreaseQty = (id) => {
    const cartItem = cart.find((item) => item.id === id);
    if (!cartItem || cartItem.quantity <= 0) return;

    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: p.stock + 1 } : p)));
    setCart((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, quantity: Math.max(0, it.quantity - 1) } : it))
        .filter((it) => it.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    const cartItem = cart.find((item) => item.id === id);
    if (!cartItem) return;

    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: p.stock + cartItem.quantity } : p)));
    setCart((prev) => prev.filter((it) => it.id !== id));
  };

  const addProduct = (newProduct) => {
    setProducts((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((p) => p.id)) + 1 : 1;
      return [...prev, { ...newProduct, id: nextId }];
    });
    setView("list");
  };

  const filtered = products.filter((p) => selectedCategory === "All" || p.category === selectedCategory);
  const selectedProduct = products.find((p) => p.id === selectedProductId) || null;

  return (
    <div className="page">
      <Navbar
        storeName={"RizeStore"}
        cartQuantity={cartQuantity}
        onToggleCart={toggleCart}
        disabled={cartQuantity === 0}
        onGoHome={goHome}
        onAddProduct={goToAddProduct}
      />

      <div className="page-body">
        {view === "add" && (
          <AddProductForm
            onAddProduct={addProduct}
            onCancel={goHome}
            categories={productCategories}
          />
        )}

        {view === "detail" && (
          <ProductDetail product={selectedProduct} onAddToCart={addToCart} onBack={goHome} />
        )}

        {view === "list" && (
          <>
            <div className="filter-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={selectedCategory === cat ? "active" : ""}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <ProductList products={filtered} onAddToCart={addToCart} onViewDetails={viewProductDetails} />
          </>
        )}

        <CartPanel
          open={cartOpen}
          cart={cart}
          onClose={toggleCart}
          onIncrease={increaseQty}
          onDecrease={decreaseQty}
          onRemove={removeFromCart}
        />
      </div>
    </div>
  );
}

export default App;
