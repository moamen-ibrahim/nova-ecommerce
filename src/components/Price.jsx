import { formatPrice } from '../utils/cart';

export default function Price({ product, className = '' }) {
  return (
    <p className={`price ${className}`.trim()}>
      <span>{formatPrice(product.price)}</span>
      {product.originalPrice && (
        <s><span className="sr-only">Previous price </span>{formatPrice(product.originalPrice)}</s>
      )}
    </p>
  );
}
