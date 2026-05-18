import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';

export default function OrderSummary() {
  const {
    cartLines,
    subtotal,
    deliveryCharge,
    total,
    totalItems,
    orderConfirmation,
    placeOrder,
  } = useCart();

  const isCartEmpty = totalItems === 0;

  return (
    <section className="section order-summary" aria-labelledby="order-heading">
      <h2 id="order-heading">Order Summary</h2>

      {orderConfirmation && (
        <p className="order-confirmation" role="status">
          {orderConfirmation}
        </p>
      )}

      {isCartEmpty ? (
        <p className="empty-state">Add items to see your order breakdown.</p>
      ) : (
        <>
          <ul className="order-lines">
            {cartLines.map(({ product, quantity, lineTotal }) => (
              <li key={product.id} className="order-line">
                <span>
                  {product.name} × {quantity}
                </span>
                <span>{formatCurrency(lineTotal)}</span>
              </li>
            ))}
          </ul>
          <dl className="order-totals">
            <div className="order-totals__row">
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>
            <div className="order-totals__row">
              <dt>Delivery</dt>
              <dd>{formatCurrency(deliveryCharge)}</dd>
            </div>
            <div className="order-totals__row order-totals__row--total">
              <dt>Total</dt>
              <dd>{formatCurrency(total)}</dd>
            </div>
          </dl>
        </>
      )}

      <button
        type="button"
        className="btn btn--primary btn--full"
        disabled={isCartEmpty}
        onClick={placeOrder}
      >
        Place order
      </button>
    </section>
  );
}
