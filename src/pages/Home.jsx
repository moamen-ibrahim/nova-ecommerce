import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Package, Truck } from 'lucide-react';
import { CATEGORIES, getProduct, products } from '../data/products';
import { formatPrice } from '../utils/cart';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

export default function Home() {
  const hero = getProduct('wireless-headphones');
  const lamp = getProduct('minimal-desk-lamp');
  const featured = products.filter((product) => product.featured);
  usePageMeta('NOVA — Everyday essentials, considered', 'Thoughtful everyday pieces for your desk, audio setup and time on the move. Discover the NOVA collection.');

  return (
    <>
      <section className="container hero">
        <div className="hero-copy">
          <p className="eyebrow page-kicker"><span className="kicker-dot" /> Everyday essentials, considered</p>
          <h1>Make room for <em>better</em> everyday.</h1>
          <p className="lead">A focused collection of useful things for the spaces you work in and the places you go.</p>
          <div className="hero-actions">
            <Button to="/shop">Explore the collection <ArrowUpRight size={17} /></Button>
            <Button to="/shop?category=Desk%20Setup" variant="text">The desk edit</Button>
          </div>
          <div className="hero-note"><span>Thoughtful by design</span><span>Useful by nature</span></div>
        </div>
        <div className="hero-visual">
          <Link to={`/product/${hero.id}`} className="hero-media" aria-label={`Discover ${hero.name}`}>
            <ProductImage product={hero} eager />
            <span className="hero-index">01 <i /> 12</span>
          </Link>
          <div className="hero-caption">
            <div><span className="eyebrow">In focus · {hero.category}</span><h2>{hero.name}</h2></div>
            <span>{formatPrice(hero.price)}</span>
          </div>
          <div className="hero-stamp" aria-hidden="true"><span>Carry<br />your day<br />with ease</span><ArrowUpRight size={17} /></div>
        </div>
      </section>

      <section className="brand-strip" aria-label="NOVA collection details">
        <div className="container brand-strip-inner"><span>12 considered objects</span><span className="strip-divider" />
          <span>4 everyday categories</span><span className="strip-divider" /><span>Made to be used daily</span></div>
      </section>

      <section className="section section-category" aria-labelledby="cat-title">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Find your focus</p><h2 id="cat-title">Shop by category</h2></div>
            <Link to="/shop" className="text-link arrow-link">View everything <ArrowUpRight size={16} /></Link></div>
          <ul className="cat-grid">
            {CATEGORIES.map((category, index) => {
              const total = products.filter((product) => product.category === category).length;
              return <li key={category}>
                <Link className={`cat-tile cat-tone-${index + 1}`} to={`/shop?category=${encodeURIComponent(category)}`}>
                  <span className="cat-count">0{index + 1} <ArrowUpRight size={16} /></span>
                  <span className="cat-bottom"><span className="cat-name">{category}</span><span className="muted">{total} {total === 1 ? 'piece' : 'pieces'}</span></span>
                </Link>
              </li>;
            })}
          </ul>
        </div>
      </section>

      <section className="section section-featured" aria-labelledby="feat-title">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">A few good things</p><h2 id="feat-title">The NOVA edit</h2></div>
            <Link to="/shop" className="text-link arrow-link">Explore all 12 pieces <ArrowUpRight size={16} /></Link></div>
          <div className="grid featured-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </div>
      </section>

      <section className="section trust-section" aria-labelledby="why-title">
        <div className="container trust-layout">
          <div className="trust-intro"><p className="eyebrow">A little more considered</p><h2 id="why-title">Good design makes the everyday easier.</h2>
            <p className="muted">NOVA brings together useful pieces that earn their place on your desk or in your bag.</p></div>
          <ul className="benefits">
            <li className="benefit"><span className="benefit-icon"><Truck size={20} /></span><div><h3>Simple shipping</h3><p className="muted">Flat $8 shipping under $100. Free over $100.</p></div></li>
            <li className="benefit"><span className="benefit-icon"><Package size={20} /></span><div><h3>A focused range</h3><p className="muted">Twelve useful products across four categories.</p></div></li>
            <li className="benefit"><span className="benefit-icon"><CheckCircle2 size={20} /></span><div><h3>Easy to explore</h3><p className="muted">No account needed. Browse, save and build a bag as you go.</p></div></li>
          </ul>
        </div>
      </section>

      <section className="section container promo-section" aria-labelledby="promo-title">
        <div className="promo">
          <div className="promo-copy"><p className="eyebrow">The desk edit · 04 pieces</p><h2 id="promo-title">A calmer place to work.</h2>
            <p className="lead">A lamp, a stand, an organizer and a keyboard bring a working surface together with intention.</p>
            <Button to="/shop?category=Desk%20Setup">Shop desk setup <ArrowUpRight size={17} /></Button></div>
          <Link to={`/product/${lamp.id}`} className="promo-media" aria-label={`Discover ${lamp.name}`}>
            <ProductImage product={lamp} />
            <span className="promo-product-note"><span>{lamp.name}</span><span>{formatPrice(lamp.price)}</span></span>
          </Link>
        </div>
      </section>
    </>
  );
}
