import { Link } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { notice, dismissNotice } = useCart();
  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      {notice && (
        <div className="toast" key={notice.id}>
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{notice.message}</span>
          {notice.action && <Link to={notice.action.to}>{notice.action.label}</Link>}
          <button type="button" aria-label="Dismiss notification" onClick={dismissNotice}><X size={16} /></button>
        </div>
      )}
    </div>
  );
}
