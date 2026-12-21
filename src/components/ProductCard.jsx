import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductImage from './ProductImage';
import Price from './Price';
import Button from './Button';

export default function ProductCard({ product }) {
  const { addItem, wishlist, toggleWishlist, openQuickView } = useCart();
  const saved = wishlist.includes(product.id);
  return (
    <article className="card">
      <div className="card-media">
        <Link className="card-image-link" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <ProductImage product={product} />
        </Link>
        <div className="card-badges">
          {product.featured && <span className="badge badge-quiet">Featured</span>}
          {product.originalPrice && <span className="badge badge-sale">Reduced</span>}
        </div>
        <div className="card-tools">
          <button
            type="button" className={`icon-button${saved ? ' is-saved' : ''}`}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={saved} onClick={() => toggleWishlist(product.id)}
          ><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
          <button type="button" className="icon-button quick-view-trigger" aria-label={`Quick view ${product.name}`} onClick={() => openQuickView(product.id)}>
            <Eye size={18} />
          </button>
        </div>
      </div>
      <div className="card-body">
        <p className="eyebrow">{product.category}</p>
        <h3 className="card-title"><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <Price product={product} />
        <Button variant="secondary" className="card-add" onClick={() => addItem(product.id)}>Add to bag</Button>
      </div>
    </article>
  );
}
