const formatINR = (amount) =>
  Number(amount).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });

function Cart({ cart, summary, onUpdateQuantity, onRemoveItem, onClearCart }) {
  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started.</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <button className="btn btn-danger" onClick={onClearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            {item.thumbnail && (
              <img
                src={item.thumbnail}
                alt={item.title}
                className="cart-item-img"
              />
            )}
            <div className="cart-item-info">
              <h3>{item.title}</h3>
              <p>{formatINR(item.price)} each</p>
            </div>
            <div className="cart-item-controls">
              <button
                className="qty-btn"
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span className="qty-value">{item.quantity}</span>
              <button
                className="qty-btn"
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <div className="cart-item-subtotal">
              {formatINR(item.price * item.quantity)}
            </div>
            <button
              className="btn btn-secondary"
              onClick={() => onRemoveItem(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Total Items</span>
          <strong>{summary.totalItems}</strong>
        </div>
        <div className="summary-row total">
          <span>Total Price</span>
          <strong>{formatINR(summary.totalPrice)}</strong>
        </div>
      </div>
    </div>
  );
}

export default Cart;

