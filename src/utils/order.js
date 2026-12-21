const KEY = 'nova-last-order';

export const createOrderNumber = () =>
  `DEMO-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 36).toString(36).toUpperCase()}`;

export function saveOrder(order) {
  try { sessionStorage.setItem(KEY, JSON.stringify(order)); } catch { /* storage unavailable */ }
}

export function loadOrder() {
  try {
    const order = JSON.parse(sessionStorage.getItem(KEY));
    return order && typeof order.number === 'string' && Array.isArray(order.items) ? order : null;
  } catch {
    return null;
  }
}
