import { useCart } from '../../hooks/useCart';
import CartItem from './CartItem';

export default function Cart() {
  const { cartLines, totalItems } = useCart();

  return (
    <section className="section cart" aria-labelledby="cart-heading">
      <h2 id="cart-heading">Cart ({totalItems} items)</h2>
      {cartLines.length === 0 ? (
        <p className="empty-state">Your cart is empty. Add items from the product list.</p>
      ) : (
        <ul className="cart-list">
          {cartLines.map((line) => (
            <CartItem key={line.product.id} line={line} />
          ))}
        </ul>
      )}
    </section>
  );
}
