import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import CartSummary from "./CartSummary";
import CategoryFilter from "./CategoryFilter";
import { products } from "../../data/products";

function Task2() {
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [search, setSearch] = useState("");

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("lab10-cart");
      const parsed = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) return [];

      return parsed.reduce((merged, item) => {
        const existing = merged.find(entry => entry.id === item.id);
        if (existing) {
          existing.quantity = (existing.quantity || 1) + (item.quantity || 1);
          return merged;
        }
        return [...merged, { ...item, quantity: item.quantity || 1 }];
      }, []);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "lab10-cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  const categories = [
    "All",
    ...new Set(products.map(p => p.category))
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(
        search.toLowerCase()
      );

    return matchesCategory && matchesSearch;
  });

  const total = cart.reduce(
    (sum, item) => sum + (item.price * (item.quantity || 1)), 0
  );

  function addToCart(product) {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);

      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart(prev =>
      prev.filter(item => item.id !== productId)
    );
  }

  return (
    <div className="catalogue-layout">
      <div className="catalogue-main">
        <div className="catalogue-toolbar">
          <div>
            <h2>Products</h2>
            <p>{filteredProducts.length} of {products.length} products</p>
          </div>
          <input
            aria-label="Search products"
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
        {filteredProducts.length === 0 && <p className="empty-state">No products found.</p>}
        <div className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              onAddToCart={() => addToCart(product)}
            />
          ))}
        </div>
      </div>
      <aside className="cart-sidebar">
        <CartSummary
          items={cart}
          onRemove={removeFromCart}
          onClear={() => setCart([])}
        />
      </aside>
    </div>
  );
}

export default Task2;
