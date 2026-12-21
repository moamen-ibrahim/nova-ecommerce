import { useState } from 'react';

export default function ProductImage({ product, eager = false }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className="img-fallback" role="img" aria-label={product.name}>{product.name}</div>;
  }
  return (
    <img
      src={product.image}
      alt={`Representative stock photo of ${product.name}`}
      width="400" height="400"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
    />
  );
}
