import ProductCard from "./ProductCard";

function ProductList({ products, loading, error, onAddToCart }) {
  if (loading) {
    return <p className="status-message">Loading products...</p>;
  }

  if (error) {
    return <p className="status-message error">{error}</p>;
  }

  if (products.length === 0) {
    return <p className="status-message">No products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;

