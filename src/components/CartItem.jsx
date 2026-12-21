import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/cart';
import ProductImage from './ProductImage';
import QuantitySelector from './QuantitySelector';

export default function CartItem({ line }) {
  const { changeQty, removeItem } = useCart();
  return (
    <li className="cart-item">
      <div className="cart-thumb"><ProductImage product={line} /></div>
      <div className="cart-info">
        <h3><Link to={`/product/${line.id}`}>{line.name}</Link></h3>
        <p className="muted">{formatPrice(line.price)} each</p>
        <QuantitySelector
          name={line.name} value={line.quantity}
          onDecrease={() => changeQty(line.id, -1)} onIncrease={() => changeQty(line.id, 1)}
        />
      </div>
      <div className="cart-side">
        <p className="line-total">{formatPrice(line.price * line.quantity)}</p>
        <button type="button" className="link-btn" onClick={() => removeItem(line.id)} aria-label={`Remove ${line.name} from cart`}>
          <Trash2 size={16} />Remove
        </button>
      </div>
    </li>
  );
}
