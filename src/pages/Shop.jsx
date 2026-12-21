import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, products } from '../data/products';
import { formatPrice } from '../utils/cart';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

const SORTS = [
  ['featured', 'Featured'],
  ['price-asc', 'Price: low to high'],
  ['price-desc', 'Price: high to low'],
  ['name-asc', 'Name: A to Z'],
];
const prices = products.map((product) => product.price);
const MIN = Math.floor(Math.min(...prices) / 10) * 10;
const MAX = Math.ceil(Math.max(...prices) / 10) * 10;

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const q = params.get('q') || '';
  const category = CATEGORIES.includes(params.get('category')) ? params.get('category') : 'All';
  const maxParam = Number(params.get('max'));
  const maxPrice = Number.isFinite(maxParam) && maxParam >= MIN && maxParam <= MAX ? maxParam : MAX;
  const sortParam = params.get('sort');
  const sort = SORTS.some(([key]) => key === sortParam) ? sortParam : 'featured';
  usePageMeta('Shop the collection | NOVA', 'Browse the NOVA collection of everyday essentials for your desk, audio setup and travel.');

  const update = (key, value, fallback = '') => {
    const next = new URLSearchParams(params);
    if (value === fallback || value === '') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  const clear = () => setParams({}, { replace: true });
  const normalizedTerm = q.trim().replace(/\s+/g, ' ');
  const hasFilters = normalizedTerm !== '' || category !== 'All' || maxPrice < MAX || sort !== 'featured';

  const activeFilters = [
    normalizedTerm && { key: 'q', label: `Search: ${normalizedTerm}`, clear: () => update('q', '') },
    category !== 'All' && { key: 'category', label: category, clear: () => update('category', 'All', 'All') },
    maxPrice < MAX && { key: 'max', label: `Up to ${formatPrice(maxPrice)}`, clear: () => update('max', String(MAX), String(MAX)) },
    sort !== 'featured' && { key: 'sort', label: SORTS.find(([key]) => key === sort)?.[1], clear: () => update('sort', 'featured', 'featured') },
  ].filter(Boolean);

  const visible = useMemo(() => {
    const term = normalizedTerm.toLowerCase();
    const list = products.filter((product) => {
      const matchesTerm = !term || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term);
      return matchesTerm && (category === 'All' || product.category === category) && product.price <= maxPrice;
    });
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [normalizedTerm, category, maxPrice, sort]);

  return (
    <div className="container shop-page">
      <header className="page-head shop-head">
        <p className="eyebrow page-kicker">The NOVA collection</p>
        <h1>Things for the everyday.</h1>
        <p className="lead">Useful pieces for focused work and lighter travel. Find your next everyday essential.</p>
      </header>

      <div className="shop-search-row">
        <div className="search shop-search">
          <label htmlFor="shop-search" className="sr-only">Search products</label>
          <Search size={18} aria-hidden="true" />
          <input id="shop-search" className="input" type="search" placeholder="Search the collection" value={q}
            onChange={(event) => update('q', event.target.value)} />
        </div>
        <button className="filter-toggle" type="button" aria-expanded={filtersOpen} aria-controls="shop-filters"
          onClick={() => setFiltersOpen((open) => !open)}>
          {filtersOpen ? <X size={18} /> : <SlidersHorizontal size={18} />}
          <span>{filtersOpen ? 'Hide filters' : 'Filters & sort'}</span>
          {activeFilters.length > 0 && <span className="filter-count">{activeFilters.length}</span>}
        </button>
      </div>

      <section id="shop-filters" className={`filter-panel${filtersOpen ? ' is-open' : ''}`} aria-label="Filter and sort products">
        <fieldset className="category-filter">
          <legend className="label">Shop by category</legend>
          <div className="chips">
            {['All', ...CATEGORIES].map((item) => (
              <button key={item} type="button" className="chip" aria-pressed={category === item}
                onClick={() => update('category', item, 'All')}>{item}</button>
            ))}
          </div>
        </fieldset>
        <div className="filter-controls">
          <div className="range-control">
            <label className="label" htmlFor="price-max">Price up to <strong>{formatPrice(maxPrice)}</strong></label>
            <input id="price-max" type="range" min={MIN} max={MAX} step="1" value={maxPrice}
              onChange={(event) => update('max', event.target.value, String(MAX))} />
            <div className="range-labels"><span>{formatPrice(MIN)}</span><span>{formatPrice(MAX)}+</span></div>
          </div>
          <div>
            <label className="label" htmlFor="sort">Sort by</label>
            <select id="sort" className="select" value={sort} onChange={(event) => update('sort', event.target.value, 'featured')}>
              {SORTS.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </div>
          <Button variant="secondary" onClick={clear} disabled={!hasFilters}>Clear all</Button>
        </div>
      </section>

      <div className="results-row">
        <p className="results" aria-live="polite">{visible.length} {visible.length === 1 ? 'piece' : 'pieces'} <span>in the collection</span></p>
        {activeFilters.length > 0 && <div className="active-filters" aria-label="Active filters">
          {activeFilters.map((filter) => <button className="active-filter" key={filter.key} type="button" onClick={filter.clear}>
            {filter.label}<X size={14} aria-hidden="true" /><span className="sr-only">Remove filter</span>
          </button>)}
          <button className="clear-inline" type="button" onClick={clear}>Clear all</button>
        </div>}
      </div>

      {visible.length ? (
        <div className="grid shop-grid">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      ) : (
        <EmptyState title="Nothing found just yet" text="Try another search or adjust the price and category filters."
          action={{ label: 'Clear filters', props: { onClick: clear } }} />
      )}
    </div>
  );
}
