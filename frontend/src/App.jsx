import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const API_URL = "http://localhost:5000";

function App() {
  const [view, setView] = useState("products");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, totalPrice: 0 });
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/products`);
      if (!res.ok) throw new Error("Could not load products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError("Failed to fetch products from server.");
    } finally {
      setLoading(false);
    }
  };

  const fetchCartData = async () => {
    try {
      const [cartRes, summaryRes] = await Promise.all([
        fetch(`${API_URL}/cart`),
        fetch(`${API_URL}/cart/summary`),
      ]);
      if (cartRes.ok) setCart(await cartRes.json());
      if (summaryRes.ok) setSummary(await summaryRes.json());
    } catch (err) {
      setError("Failed to load cart data.");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCartData();
  }, []);

  const handleSearch = async (searchText) => {
    const trimmed = searchText.trim();
    if (!trimmed) {
      fetchProducts();
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${API_URL}/products/search?q=${encodeURIComponent(trimmed)}`
      );
      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError("Failed to search products.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setQuery("");
    fetchProducts();
  };

  const handleAddToCart = async (product) => {
    try {
      const res = await fetch(`${API_URL}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1,
        }),
      });
      if (res.ok) {
        await fetchCartData();
      }
    } catch (err) {
      setError("Failed to add item to cart.");
    }
  };

  const handleUpdateQuantity = async (id, quantity) => {
    try {
      const res = await fetch(`${API_URL}/cart/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      if (res.ok) {
        await fetchCartData();
      }
    } catch (err) {
      setError("Failed to update quantity.");
    }
  };

  const handleRemoveItem = async (id) => {
    try {
      const res = await fetch(`${API_URL}/cart/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchCartData();
      }
    } catch (err) {
      setError("Failed to remove item.");
    }
  };

  const handleClearCart = async () => {
    try {
      const res = await fetch(`${API_URL}/cart`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchCartData();
      }
    } catch (err) {
      setError("Failed to clear cart.");
    }
  };

  return (
    <div className="app">
      <Navbar view={view} setView={setView} totalItems={summary.totalItems} />
      <main className="main-content">
        {view === "products" ? (
          <>
            <SearchBar
              query={query}
              setQuery={setQuery}
              onSearch={handleSearch}
              onClear={handleClearSearch}
            />
            <ProductList
              products={products}
              loading={loading}
              error={error}
              onAddToCart={handleAddToCart}
            />
          </>
        ) : (
          <Cart
            cart={cart}
            summary={summary}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </main>
    </div>
  );
}

export default App;

