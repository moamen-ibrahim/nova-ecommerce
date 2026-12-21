import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { getProduct } from '../data/products';
import { MAX_QTY, calcShipping, calcSubtotal, countUnits, sanitizeCart } from '../utils/cart';

const CART_KEY = 'nova-cart-v1';
const WISHLIST_KEY = 'nova-wishlist-v1';
const RECENT_KEY = 'nova-recently-viewed-v1';
const CartContext = createContext(null);

function readStored(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function sanitizeProductIds(value, limit = Infinity) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id) => typeof id === 'string' && getProduct(id)))].slice(0, limit);
}

function initialState() {
  return {
    items: sanitizeCart(readStored(CART_KEY)),
    wishlist: sanitizeProductIds(readStored(WISHLIST_KEY)),
    recentlyViewed: sanitizeProductIds(readStored(RECENT_KEY), 8),
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.items.find((item) => item.id === action.id);
      const quantity = Math.min(MAX_QTY, (existing?.quantity ?? 0) + action.quantity);
      const items = existing
        ? state.items.map((item) => (item.id === action.id ? { ...item, quantity } : item))
        : [...state.items, { id: action.id, quantity }];
      return { ...state, items };
    }
    case 'change':
      return {
        ...state,
        items: state.items.map((item) => item.id === action.id
          ? { ...item, quantity: Math.min(MAX_QTY, Math.max(1, item.quantity + action.delta)) }
          : item),
      };
    case 'remove':
      return { ...state, items: state.items.filter((item) => item.id !== action.id) };
    case 'clear-cart':
      return { ...state, items: [] };
    case 'toggle-wishlist':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [action.id, ...state.wishlist],
      };
    case 'record-view':
      return { ...state, recentlyViewed: [action.id, ...state.recentlyViewed.filter((id) => id !== action.id)].slice(0, 8) };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [notice, setNotice] = useState(null);
  const [quickViewId, setQuickViewId] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.items));
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(state.wishlist));
      localStorage.setItem(RECENT_KEY, JSON.stringify(state.recentlyViewed));
    } catch { /* storage unavailable */ }
  }, [state]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const announce = useCallback((message, action = null) => {
    setNotice({ id: Date.now(), message, action });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(null), 3600);
  }, []);
  const dismissNotice = useCallback(() => {
    clearTimeout(timer.current);
    setNotice(null);
  }, []);

  const addItem = useCallback((id, quantity = 1) => {
    const product = getProduct(id);
    if (!product) return;
    const current = state.items.find((item) => item.id === id)?.quantity ?? 0;
    const added = Math.min(quantity, MAX_QTY - current);
    if (added > 0) dispatch({ type: 'add', id, quantity: added });
    if (added <= 0) announce(`${product.name}: limit of ${MAX_QTY} per item reached`);
    else if (added < quantity) announce(`Added ${added} ${product.name}. Limit is ${MAX_QTY} per item`, { label: 'View cart', to: '/cart' });
    else announce(`${product.name} added to your bag`, { label: 'View bag', to: '/cart' });
  }, [state.items, announce]);

  const changeQty = useCallback((id, delta) => {
    const item = state.items.find((entry) => entry.id === id);
    const product = getProduct(id);
    if (!item || !product) return;
    const quantity = Math.min(MAX_QTY, Math.max(1, item.quantity + delta));
    if (quantity === item.quantity) return;
    dispatch({ type: 'change', id, delta });
    announce(`${product.name} quantity updated to ${quantity}`);
  }, [state.items, announce]);

  const removeItem = useCallback((id) => {
    const product = getProduct(id);
    if (!product || !state.items.some((item) => item.id === id)) return;
    dispatch({ type: 'remove', id });
    announce(`${product.name} removed from your bag`);
  }, [state.items, announce]);

  const toggleWishlist = useCallback((id) => {
    const product = getProduct(id);
    if (!product) return;
    const removing = state.wishlist.includes(id);
    dispatch({ type: 'toggle-wishlist', id });
    announce(removing ? `${product.name} removed from your wishlist` : `${product.name} saved to your wishlist`,
      removing ? null : { label: 'View wishlist', to: '/wishlist' });
  }, [state.wishlist, announce]);

  const recordViewed = useCallback((id) => {
    if (getProduct(id)) dispatch({ type: 'record-view', id });
  }, []);
  const openQuickView = useCallback((id) => setQuickViewId(id), []);
  const closeQuickView = useCallback(() => setQuickViewId(null), []);
  const clearCart = useCallback(() => dispatch({ type: 'clear-cart' }), []);

  const value = useMemo(() => {
    const lines = state.items.map((item) => ({ ...getProduct(item.id), quantity: item.quantity }));
    const subtotal = calcSubtotal(lines);
    const shipping = calcShipping(subtotal);
    return {
      lines, subtotal, shipping, total: subtotal + shipping, count: countUnits(lines), notice,
      wishlist: state.wishlist,
      wishlistProducts: state.wishlist.map(getProduct).filter(Boolean),
      recentlyViewed: state.recentlyViewed.map(getProduct).filter(Boolean),
      quickViewProduct: getProduct(quickViewId),
      addItem, changeQty, removeItem, clearCart, toggleWishlist, recordViewed,
      openQuickView, closeQuickView, announce, dismissNotice,
    };
  }, [state, notice, quickViewId, addItem, changeQty, removeItem, clearCart, toggleWishlist, recordViewed, openQuickView, closeQuickView, announce, dismissNotice]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
