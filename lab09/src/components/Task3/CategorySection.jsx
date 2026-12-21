function CategorySection({
  category,
  children
}) {
  return (
    <section className="category-section">

      <h2>{category}</h2>

      <div className="product-grid">
        {children}
      </div>

    </section>
  );
}

export default CategorySection;
