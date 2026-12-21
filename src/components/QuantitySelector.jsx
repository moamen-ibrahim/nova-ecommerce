import { Minus, Plus } from 'lucide-react';
import { MAX_QTY } from '../utils/cart';

export default function QuantitySelector({ value, onDecrease, onIncrease, name }) {
  return (
    <div className="qty" role="group" aria-label={name ? `Quantity for ${name}` : 'Quantity'}>
      <button type="button" onClick={onDecrease} disabled={value <= 1} aria-label="Decrease quantity"><Minus size={16} /></button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={onIncrease} disabled={value >= MAX_QTY} aria-label="Increase quantity"><Plus size={16} /></button>
    </div>
  );
}
