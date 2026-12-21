import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="wordmark">NOVA</p>
            <p className="muted">Everyday essentials for work and travel. This site is a front-end demo store.</p>
          </div>
          <div>
            <h2>Shop</h2>
            <ul>
              <li><Link to="/shop">All products</Link></li>
              {CATEGORIES.map((c) => (
                <li key={c}><Link to={`/shop?category=${encodeURIComponent(c)}`}>{c}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Your order</h2>
            <ul>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/cart">Your bag</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
            </ul>
          </div>
        </div>
        <p className="footer-base">Demo project. No real orders or payments are processed.</p>
      </div>
    </footer>
  );
}
