import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

export default function Cart() {
  const { lines, subtotal, shipping, total } = useCart();
  usePageMeta('Your bag | NOVA', 'Review the pieces in your NOVA shopping bag.');
  return (
    <div className="container cart-page">
      <header className="page-head"><p className="eyebrow">A good start</p><h1>Your bag</h1></header>
      {lines.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          text="Add something from the shop and it will appear here."
          action={{ label: 'Continue shopping', props: { to: '/shop' } }}
        />
      ) : (
        <div className="layout-2">
          <ul className="cart-list">{lines.map((l) => <CartItem key={l.id} line={l} />)}</ul>
          <CartSummary lines={lines} subtotal={subtotal} shipping={shipping} total={total}>
            <Button to="/checkout" className="btn-block">Go to checkout</Button>
          </CartSummary>
        </div>
      )}
    </div>
  );
}
