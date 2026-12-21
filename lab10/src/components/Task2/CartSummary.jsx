function CartSummary({
  items,
  onRemove,
  onClear
}) {
  const total = items.reduce(
    (sum, item) => sum + (item.price * (item.quantity || 1)), 0
  );

  return (
    <div className="card">

      <h2>Shopping Cart</h2>

      {items.length === 0 && (
        <p>Your cart is empty.</p>
      )}

      {items.map(item => (
        <div
          className="cart-item"
          key={item.id}
        >
          <div>
            <strong>{item.name}</strong>
            <p>
              Qty {item.quantity || 1} · Rs. {(item.price * (item.quantity || 1)).toLocaleString()}
            </p>
          </div>

          <button
            className="danger"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Total: Rs. {total.toLocaleString()}</h3>

      <button
        className="danger"
        disabled={items.length === 0}
        onClick={onClear}
      >
        Clear Cart
      </button>

    </div>
  );
}

export default CartSummary;
