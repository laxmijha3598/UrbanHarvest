import { useCart } from '../../hooks/useCart';

export default function CartBadge() {
  const { totalItems } = useCart();

  return (
    <div className="cart-badge" aria-live="polite">
      <span className="cart-badge__label">Cart</span>
      <span className="cart-badge__count">{totalItems}</span>
    </div>
  );
}
