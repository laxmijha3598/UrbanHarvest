import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartItem({ line }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const { product, quantity } = line;

  return (
    <li className="cart-item">
      <div className="cart-item__info">
        <span className="cart-item__name">{product.name}</span>
        <span className="cart-item__meta">
          {formatCurrency(product.price)} · {product.unit}
        </span>
      </div>
      <div className="cart-item__actions">
        <div className="quantity-control">
          <button
            type="button"
            className="quantity-control__btn"
            aria-label={`Decrease ${product.name} quantity`}
            onClick={() => decreaseQuantity(product.id)}
          >
            −
          </button>
          <span className="quantity-control__value">{quantity}</span>
          <button
            type="button"
            className="quantity-control__btn"
            aria-label={`Increase ${product.name} quantity`}
            onClick={() => increaseQuantity(product.id)}
          >
            +
          </button>
        </div>
        <button
          type="button"
          className="btn btn--text"
          onClick={() => removeFromCart(product.id)}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
