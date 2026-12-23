function Navbar({ view, setView, totalItems }) {
  return (
    <header className="navbar">
      <div className="nav-brand" onClick={() => setView("products")}>
        ShopCart
      </div>
      <nav className="nav-links">
        <button
          className={view === "products" ? "nav-btn active" : "nav-btn"}
          onClick={() => setView("products")}
        >
          Products
        </button>
        <button
          className={view === "cart" ? "nav-btn active" : "nav-btn"}
          onClick={() => setView("cart")}
        >
          Cart <span className="cart-badge">{totalItems}</span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;

