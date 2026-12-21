import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, formatPrice } from '../utils/cart';

export default function CartSummary({ lines, subtotal, shipping, total, showItems = false, children }) {
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  return (
    <aside className="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">Order summary</h2>
      {showItems && (
        <ul className="summary-items">
          {lines.map((l) => (
            <li key={l.id}><span>{l.name} × {l.quantity}</span><span>{formatPrice(l.price * l.quantity)}</span></li>
          ))}
        </ul>
      )}
      <dl className="summary-rows">
        <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
        <div><dt>Shipping</dt><dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
        <div className="total"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
      </dl>
      <p className="note">
        Flat {formatPrice(SHIPPING_FEE)} shipping under {formatPrice(FREE_SHIPPING_THRESHOLD)}; free from {formatPrice(FREE_SHIPPING_THRESHOLD)}.
        {remaining > 0 && ` Add ${formatPrice(remaining)} more for free shipping.`}
      </p>
      {children}
    </aside>
  );
}
