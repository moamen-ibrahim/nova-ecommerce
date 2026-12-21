import { useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { formatPrice } from '../utils/cart';
import { loadOrder } from '../utils/order';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

export default function OrderSuccess() {
  const { state } = useLocation();
  const order = state?.order || loadOrder();
  usePageMeta('Demo order confirmed | NOVA', 'Your NOVA demo order confirmation. No payment was processed.');

  if (!order) {
    return (
      <div className="container">
        <header className="page-head"><h1>No order to show</h1></header>
        <EmptyState title="Nothing here yet" text="Order confirmations appear after you complete the demo checkout."
          action={{ label: 'Go to shop', props: { to: '/shop' } }} />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="success">
        <CheckCircle2 size={44} className="big" />
        <h1>Demo order confirmed</h1>
        <p className="lead">Thanks, {order.name.split(' ')[0]}. This was a demonstration: nothing was charged, shipped or sent to a server.</p>
        <dl className="summary-rows full">
          <div><dt>Order number</dt><dd className="order-no">{order.number}</dd></div>
          <div><dt>Date</dt><dd>{new Date(order.date).toLocaleDateString('en-US', { dateStyle: 'medium' })}</dd></div>
          <div><dt>Confirmation sent to</dt><dd>{order.email} (demo only)</dd></div>
        </dl>
        <ul className="summary-items full">
          {order.items.map((i) => (
            <li key={i.id}><span>{i.name} × {i.quantity}</span><span>{formatPrice(i.price * i.quantity)}</span></li>
          ))}
        </ul>
        <dl className="summary-rows full">
          <div><dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
          <div><dt>Shipping</dt><dd>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</dd></div>
          <div className="total"><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
        </dl>
        <Button to="/shop">Continue shopping</Button>
      </div>
    </div>
  );
}
