import { ShoppingCart, Search } from 'lucide-react';

export default function Navbar({ searchQuery, setSearchQuery, onSearch, cartCount, onOpenCart }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <nav className="navbar">
      <div className="brand" style={{ cursor: 'pointer' }} onClick={() => { setSearchQuery(''); onSearch(''); }}>
        ShopEase
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Search products (e.g. phone, laptop)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          <Search size={18} /> Search
        </button>
      </form>

      <button className="btn btn-outline cart-btn" onClick={onOpenCart}>
        <ShoppingCart size={20} />
        Cart
        <span className="badge">{cartCount}</span>
      </button>
    </nav>
  );
}