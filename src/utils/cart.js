import { getProduct } from '../data/products';

export const MAX_QTY = 10;
export const SHIPPING_FEE = 8;
export const FREE_SHIPPING_THRESHOLD = 100;

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const formatPrice = (n) => usd.format(n);

export const countUnits = (lines) => lines.reduce((sum, l) => sum + l.quantity, 0);
export const calcSubtotal = (lines) => lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
export const calcShipping = (subtotal) => (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE);

export function sanitizeCart(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const items = [];
  for (const entry of raw) {
    if (!entry || typeof entry.id !== 'string' || seen.has(entry.id) || !getProduct(entry.id)) continue;
    const quantity = Number(entry.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) continue;
    seen.add(entry.id);
    items.push({ id: entry.id, quantity: Math.min(quantity, MAX_QTY) });
  }
  return items;
}
