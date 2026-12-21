import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import usePageMeta from '../hooks/usePageMeta';

export default function Wishlist() {
  const { wishlistProducts } = useCart();
  usePageMeta('Your wishlist | NOVA', 'A considered shortlist of the NOVA everyday essentials you have saved.');

  return (
    <div className="container wishlist-page">
      <header className="page-head">
        <p className="eyebrow page-kicker"><Heart size={15} /> Saved for later</p>
        <h1>Your wishlist</h1>
        <p className="lead">Keep the pieces you have your eye on in one place.</p>
      </header>
      {wishlistProducts.length ? (
        <>
          <p className="results">{wishlistProducts.length} {wishlistProducts.length === 1 ? 'saved piece' : 'saved pieces'}</p>
          <div className="grid shop-grid">{wishlistProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </>
      ) : (
        <EmptyState title="Your wishlist is empty" text="Save a product with the heart button and it will be here when you return."
          action={{ label: 'Explore the collection', props: { to: '/shop' } }} />
      )}
    </div>
  );
}
