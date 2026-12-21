function ProductCard({
  name,
  price,
  category,
  inStock
}) {
  return (
    <div className="product-card">

      <h2>{name}</h2>

      <p className="product-category">
        {category}
      </p>

      <h3 className="product-price">
        Rs. {price.toLocaleString("en-PK")}
      </h3>

      <p className={inStock ? "in-stock" : "out-of-stock"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>

      <button
        className="ui-button primary"
        disabled={!inStock}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
