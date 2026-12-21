import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, ShieldCheck } from 'lucide-react';
import { getProduct, products } from '../data/products';
import { useCart } from '../context/CartContext';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import QuantitySelector from '../components/QuantitySelector';
import Price from '../components/Price';
import Button from '../components/Button';
import { formatPrice, MAX_QTY } from '../utils/cart';
import usePageMeta from '../hooks/usePageMeta';

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addItem, wishlist, toggleWishlist, recentlyViewed, recordViewed } = useCart();
  const [quantity, setQuantity] = useState(1);
  const saved = product ? wishlist.includes(product.id) : false;
  usePageMeta(product ? `${product.name} | NOVA` : 'Product not found | NOVA',
    product ? `${product.description} Shop ${product.name} from the NOVA everyday essentials collection.` : 'Browse the NOVA everyday essentials collection.');

  useEffect(() => { setQuantity(1); if (product) recordViewed(product.id); }, [id, product, recordViewed]);

  if (!product) {
    return <div className="container page-head"><p className="eyebrow">NOVA collection</p><h1>Product not found</h1>
      <p className="lead">We couldn't find a product at this address. It may have been removed or the link is wrong.</p>
      <div><Button to="/shop">Back to shop</Button></div></div>;
  }

  const related = [
    ...products.filter((item) => item.category === product.category && item.id !== product.id),
    ...products.filter((item) => item.category !== product.category),
  ].slice(0, 4);
  const recentlyViewedProducts = recentlyViewed.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="container product-page">
      <Breadcrumbs items={[
        { label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' },
        { label: product.category, to: `/shop?category=${encodeURIComponent(product.category)}` }, { label: product.name },
      ]} />
      <div className="pdp">
        <div className="pdp-visual">
          <div className="pdp-media"><ProductImage key={product.id} product={product} eager /></div>
          <p className="image-caption"><span>Representative photo</span><span>{product.category}</span></p>
          <p className="image-note">Demo catalog image; the actual product may differ.</p>
        </div>
        <div className="pdp-info">
          <p className="eyebrow">{product.category} <span className="pdp-dot">·</span> Everyday essentials</p>
          <h1>{product.name}</h1>
          <Price product={product} className="pdp-price" />
          <p className="pdp-description">{product.description}</p>
          <p className={`stock${product.stockStatus === 'Low stock' ? ' low' : ''}`}>{product.stockStatus} <span>· sample data</span></p>
          <div className="pdp-rule" />
          <div className="buy">
            <QuantitySelector name={product.name} value={quantity}
              onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
              onIncrease={() => setQuantity((value) => Math.min(MAX_QTY, value + 1))} />
            <Button onClick={() => addItem(product.id, quantity)}>Add to bag <span>·</span> {formatPrice(product.price * quantity)}</Button>
            <button type="button" className={`save-button pdp-save${saved ? ' is-saved' : ''}`} onClick={() => toggleWishlist(product.id)} aria-pressed={saved}>
              <Heart size={19} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved' : 'Save'}
            </button>
          </div>
          <div className="pdp-footnote"><ShieldCheck size={18} /><span>Thoughtful essentials for work, home and travel.</span></div>
          <div className="product-details-note"><h2>Made for everyday use</h2><p>{product.description}</p></div>
        </div>
      </div>

      <section className="related" aria-labelledby="rel-title">
        <div className="section-head"><div><p className="eyebrow">Keep exploring</p><h2 id="rel-title">You may also like</h2></div></div>
        <div className="grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </section>
      {recentlyViewedProducts.length > 0 && <section className="related recent-section" aria-labelledby="recent-title">
        <div className="section-head"><div><p className="eyebrow">A path back</p><h2 id="recent-title">Recently viewed</h2></div></div>
        <div className="grid">{recentlyViewedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </section>}
    </div>
  );
}
