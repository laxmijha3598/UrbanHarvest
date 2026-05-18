import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const isOutOfStock = !product.inStock;

  return (
    <article
      className={`product-card ${isOutOfStock ? 'product-card--out-of-stock' : ''}`}
    >
      <div className="product-card__header">
        <h3 className="product-card__name">{product.name}</h3>
        <span className="product-card__category">{product.category}</span>
      </div>
      <div className="product-card__details">
        <p className="product-card__price">{formatCurrency(product.price)}</p>
        <p className="product-card__unit">{product.unit}</p>
      </div>
      {isOutOfStock ? (
        <span className="product-card__status">Out of stock</span>
      ) : (
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => addToCart(product.id)}
        >
          Add to cart
        </button>
      )}
    </article>
  );
}
