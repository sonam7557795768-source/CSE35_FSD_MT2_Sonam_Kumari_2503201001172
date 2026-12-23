import { X, Trash2 } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  summary,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}) {
  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Cart ({summary.totalItems})</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p style={{ color: '#64748b', textAlign: 'center', marginTop: '2rem' }}>
              Your cart is empty.
            </p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.thumbnail} alt={item.title} />
                <div className="cart-item-info">
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.title}</div>
                  <div style={{ color: '#64748b', fontSize: '0.85rem' }}>
                    ${item.price.toFixed(2)} each
                  </div>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.quantity - 1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                  title="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${summary.subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>${summary.tax.toFixed(2)}</span>
            </div>
            <div className="summary-row summary-total">
              <span>Grand Total</span>
              <span>${summary.grandTotal.toFixed(2)}</span>
            </div>
            <button
              className="btn btn-danger"
              style={{ justifyContent: 'center', marginTop: '0.75rem' }}
              onClick={onClearCart}
            >
              Clear Entire Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}