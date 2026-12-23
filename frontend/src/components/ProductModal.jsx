import { X, Plus } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={product.thumbnail} alt={product.title} className="modal-img" />
        <div className="modal-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <span className="card-category">{product.category}</span>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>
          <h2>{product.title}</h2>
          <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.5 }}>{product.description}</p>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '0.5rem' }}>
            ${product.price.toFixed(2)}
          </div>
          <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
            Rating: ⭐ {product.rating} | Stock: {product.stock}
          </p>
          <button
            className="btn btn-primary"
            style={{ marginTop: 'auto', justifyContent: 'center' }}
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
          >
            <Plus size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}