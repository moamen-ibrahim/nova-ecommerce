import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductImage from './ProductImage';
import Price from './Price';
import Button from './Button';

export default function ProductQuickView() {
  const dialog = useRef(null);
  const { quickViewProduct: product, closeQuickView, addItem, wishlist, toggleWishlist } = useCart();
  const open = Boolean(product);
  const saved = product ? wishlist.includes(product.id) : false;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog ref={dialog} className="quick-dialog" aria-labelledby="quick-view-title"
      onClose={closeQuickView} onClick={(event) => { if (event.target === event.currentTarget) closeQuickView(); }}>
      {product && (
        <div className="quick-panel">
          <button type="button" className="icon-button quick-close" aria-label="Close product preview" onClick={closeQuickView} autoFocus><X size={20} /></button>
          <div className="quick-media"><ProductImage product={product} eager /></div>
          <div className="quick-info">
            <p className="eyebrow">{product.category}</p>
            <h2 id="quick-view-title">{product.name}</h2>
            <Price product={product} className="quick-price" />
            <p>{product.description}</p>
            <div className="quick-actions">
              <Button onClick={() => addItem(product.id)}>Add to bag</Button>
              <button type="button" className={`save-button${saved ? ' is-saved' : ''}`} onClick={() => toggleWishlist(product.id)} aria-pressed={saved}>
                <Heart size={18} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved to wishlist' : 'Save to wishlist'}
              </button>
              <Link className="text-link" to={`/product/${product.id}`} onClick={closeQuickView}>View full details</Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
