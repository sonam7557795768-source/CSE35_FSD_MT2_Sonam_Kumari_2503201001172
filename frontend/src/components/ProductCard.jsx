import { Plus } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onViewDetails }) {
  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="card-img"
        onClick={() => onViewDetails(product.id)}
      />
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h3 className="card-title" onClick={() => onViewDetails(product.id)}>
          {product.title}
        </h3>
        <div className="card-price">${product.price.toFixed(2)}</div>
        <div className="card-actions">
          <button
            className="btn btn-primary"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => onAddToCart(product)}
          >
            <Plus size={16} /> Add to Cart
          </button>
          <button className="btn btn-outline" onClick={() => onViewDetails(product.id)}>
            Details
          </button>
        </div>
      </div>
    </div>
  );
}