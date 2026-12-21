import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createOrderNumber, saveOrder } from '../utils/order';
import CartSummary from '../components/CartSummary';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

const minLength = (n, msg) => (v) => (v.trim().length >= n ? '' : msg);
const FIELDS = [
  { id: 'name', label: 'Full name', autoComplete: 'name', check: minLength(2, 'Enter your full name.') },
  { id: 'email', label: 'Email address', type: 'email', autoComplete: 'email',
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address, like name@example.com.') },
  { id: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel',
    check: (v) => {
      const digits = v.replace(/\D/g, '');
      return /^[\d\s\-().+]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a phone number with 7 to 15 digits.';
    } },
  { id: 'address', label: 'Street address', autoComplete: 'street-address', wide: true, check: minLength(5, 'Enter your street address.') },
  { id: 'city', label: 'City', autoComplete: 'address-level2', check: minLength(2, 'Enter your city.') },
  { id: 'postal', label: 'Postal code', autoComplete: 'postal-code',
    check: (v) => (/^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(v.trim()) ? '' : 'Enter a valid postal code.') },
];

export default function Checkout() {
  const { lines, subtotal, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [values, setValues] = useState(() => Object.fromEntries(FIELDS.map((f) => [f.id, ''])));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  usePageMeta('Demo checkout | NOVA', 'Review your bag and complete the simulated NOVA checkout. No payment is taken.');

  if (lines.length === 0) {
    return (
      <div className="container">
        <header className="page-head"><h1>Checkout</h1></header>
        <EmptyState title="Your cart is empty" text="Add a product before checking out."
          action={{ label: 'Back to shop', props: { to: '/shop' } }} />
      </div>
    );
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    const found = Object.fromEntries(FIELDS.map((f) => [f.id, f.check(values[f.id])]));
    setErrors(found);
    const first = FIELDS.find((f) => found[f.id]);
    if (first) {
      document.getElementById(first.id)?.focus();
      return;
    }
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const order = {
      number: createOrderNumber(),
      date: new Date().toISOString(),
      name: values.name.trim(),
      email: values.email.trim(),
      items: lines.map((l) => ({ id: l.id, name: l.name, quantity: l.quantity, price: l.price })),
      subtotal, shipping, total,
    };
    saveOrder(order);
    clearCart();
    navigate('/order-success', { replace: true, state: { order } });
  }

  return (
    <div className="container">
      <header className="page-head"><h1>Checkout</h1></header>
      <p className="demo-banner" role="note">
        <Info size={18} />
        <span>This is a demo checkout. No payment is taken, no card details are asked for, and nothing is sent anywhere.</span>
      </p>
      <div className="layout-2">
        <form className="form" onSubmit={onSubmit} noValidate aria-busy={submitting}>
          <div className="form-grid">
            {FIELDS.map((f) => {
              const err = errors[f.id];
              return (
                <div key={f.id} className={`field${f.wide ? ' span-2' : ''}${err ? ' has-error' : ''}`}>
                  <label htmlFor={f.id}>{f.label}</label>
                  <input
                    id={f.id} name={f.id} type={f.type || 'text'} autoComplete={f.autoComplete}
                    value={values[f.id]} disabled={submitting} required
                    aria-invalid={!!err} aria-describedby={err ? `${f.id}-error` : undefined}
                    onChange={(e) => {
                      const v = e.target.value;
                      setValues((s) => ({ ...s, [f.id]: v }));
                      if (errors[f.id]) setErrors((s) => ({ ...s, [f.id]: f.check(v) }));
                    }}
                    onBlur={() => setErrors((s) => ({ ...s, [f.id]: f.check(values[f.id]) }))}
                  />
                  {err && <p className="field-error" id={`${f.id}-error`}><AlertCircle size={16} />{err}</p>}
                </div>
              );
            })}
          </div>
          <Button type="submit" className="btn-block" disabled={submitting}>
            {submitting ? 'Processing demo order…' : 'Place demo order'}
          </Button>
        </form>
        <CartSummary lines={lines} subtotal={subtotal} shipping={shipping} total={total} showItems />
      </div>
    </div>
  );
}
