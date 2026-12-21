import ProductCard from "./ProductCard";
import CategorySection from "./CategorySection";
import { Footer } from "./Layout";
import { products } from "../../data/products";

function Task3() {

  const categories = [
    ...new Set(products.map(p => p.category))
  ];

  const inStockCount = products.filter(
    p => p.inStock
  ).length;

  const cheapest = products.reduce(
    (min, product) =>
      product.price < min.price ? product : min
  );

  return (
    <div>

      <header className="catalogue-header">

        <h1>Product Catalogue</h1>

        <div className="statistics">

          <div className="stat-card">
            <p>Total Products</p>
            <h2>{products.length}</h2>
          </div>

          <div className="stat-card">
            <p>Products In Stock</p>
            <h2>{inStockCount}</h2>
          </div>

        </div>

      </header>

      <div className="cheapest-banner">
        Cheapest Product: <strong>{cheapest.name}</strong>
        {" - Rs. "}{cheapest.price}
      </div>

      {categories.map(category => (

        <CategorySection
          key={category}
          category={category}
        >

          {products
            .filter(p => p.category === category)
            .map(product => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                inStock={product.inStock}
              />
            ))
          }

        </CategorySection>

      ))}

      <Footer />

    </div>
  );
}

export default Task3;
