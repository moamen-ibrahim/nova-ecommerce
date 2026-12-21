import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/products';
import { formatPrice } from '../utils/cart';
import ProductImage from './ProductImage';
import QuantitySelector from './QuantitySelector';
import Button from './Button';

function CartDrawer({ open, onClose }) {
  const dialog = useRef(null);
  const { lines, count, subtotal, changeQty, removeItem } = useCart();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog} className="drawer-dialog" aria-labelledby="drawer-title"
      onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="drawer-panel">
        <header className="drawer-head">
          <div><p className="eyebrow">Your bag</p><h2 id="drawer-title">{count} {count === 1 ? 'item' : 'items'}</h2></div>
          <button type="button" className="icon-button" aria-label="Close bag" onClick={onClose}><X size={20} /></button>
        </header>
        {lines.length === 0 ? (
          <div className="drawer-empty"><p>Your bag is waiting for something useful.</p><Button to="/shop" onClick={onClose}>Explore the collection</Button></div>
        ) : (
          <>
            <ul className="drawer-items">
              {lines.map((line) => (
                <li className="drawer-item" key={line.id}>
                  <Link className="drawer-thumb" to={`/product/${line.id}`} onClick={onClose} aria-label={`View ${line.name}`}><ProductImage product={line} /></Link>
                  <div className="drawer-item-info">
                    <Link to={`/product/${line.id}`} onClick={onClose}>{line.name}</Link>
                    <p className="muted">{formatPrice(line.price)}</p>
                    <QuantitySelector name={line.name} value={line.quantity}
                      onDecrease={() => changeQty(line.id, -1)} onIncrease={() => changeQty(line.id, 1)} />
                  </div>
                  <button type="button" className="link-btn drawer-remove" onClick={() => removeItem(line.id)} aria-label={`Remove ${line.name} from bag`}>Remove</button>
                </li>
              ))}
            </ul>
            <div className="drawer-bottom">
              <p><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></p>
              <p className="muted">Shipping is calculated at checkout.</p>
              <Button to="/cart" onClick={onClose} className="btn-block">View bag</Button>
              <Link className="drawer-checkout" to="/checkout" onClick={onClose}>Continue to checkout</Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { pathname, search } = useLocation();
  const activeCategory = new URLSearchParams(search).get('category');
  const { count, wishlist } = useCart();

  useEffect(() => { setMenuOpen(false); }, [pathname, search]);

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <Link to="/" className="wordmark" aria-label="NOVA home">NOVA<span className="wordmark-mark">.</span></Link>
          <nav id="primary-nav" className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Primary">
            <Link className={pathname === '/shop' && !activeCategory ? 'active' : ''} to="/shop">Shop all</Link>
            {CATEGORIES.map((category) => <Link key={category}
              className={pathname === '/shop' && activeCategory === category ? 'active' : ''}
              to={`/shop?category=${encodeURIComponent(category)}`}>{category}</Link>)}
            <Link className="mobile-wishlist-link" to="/wishlist">Wishlist ({wishlist.length})</Link>
          </nav>
          <div className="nav-actions">
            <Link to="/wishlist" className="nav-icon-link wishlist-link" aria-label={`Wishlist, ${wishlist.length} ${wishlist.length === 1 ? 'item' : 'items'}`}>
              <Heart size={20} /><span className="nav-icon-label">Saved</span>
              {wishlist.length > 0 && <span className="cart-count" aria-hidden="true">{wishlist.length}</span>}
            </Link>
            <button type="button" className="nav-icon-link cart-link" aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => setCartOpen(true)}>
              <ShoppingBag size={21} /><span className="nav-icon-label">Bag</span>
              {count > 0 && <span className="cart-count" aria-hidden="true">{count}</span>}
            </button>
            <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
