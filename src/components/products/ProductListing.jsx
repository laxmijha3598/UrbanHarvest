import { useMemo, useState } from 'react';
import { products } from '../../data/products';
import CategoryFilter from './CategoryFilter';
import ProductCard from './ProductCard';

export default function ProductListing() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return products;
    }
    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="section product-listing" aria-labelledby="products-heading">
      <div className="section__header">
        <h2 id="products-heading">Products</h2>
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>
      <ul className="product-grid">
        {filteredProducts.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
