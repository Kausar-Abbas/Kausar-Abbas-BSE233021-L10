function ProductCard({
  name,
  price,
  category,
  onAddToCart
}) {
  return (
    <div className="card product-card">

      <span className="category-label">
        {category}
      </span>

      <h2>{name}</h2>

      <h3 className="price">
        Rs. {price.toLocaleString()}
      </h3>

      <button onClick={onAddToCart}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
