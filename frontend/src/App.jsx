import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';

const API_URL = 'http://localhost:5000';

export default function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, subtotal: 0, tax: 0, grandTotal: 0 });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCartData();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/products`);
      setProducts(res.data.products || []);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      return fetchProducts();
    }
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/products/search?q=${encodeURIComponent(query)}`);
      setProducts(res.data.products || []);
    } catch (err) {
      console.error('Error searching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (id) => {
    try {
      const res = await axios.get(`${API_URL}/products/${id}`);
      setSelectedProduct(res.data);
    } catch (err) {
      console.error('Error fetching product details:', err);
    }
  };

  const fetchCartData = async () => {
    try {
      const [cartRes, summaryRes] = await Promise.all([
        axios.get(`${API_URL}/cart`),
        axios.get(`${API_URL}/cart/summary`)
      ]);
      setCart(cartRes.data);
      setSummary(summaryRes.data);
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      await axios.post(`${API_URL}/cart`, {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1
      });
      await fetchCartData();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  const handleUpdateQty = async (id, quantity) => {
    try {
      await axios.put(`${API_URL}/cart/${id}`, { quantity });
      await fetchCartData();
    } catch (err) {
      console.error('Error updating quantity:', err);
    }
  };

  const handleRemoveItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/cart/${id}`);
      await fetchCartData();
    } catch (err) {
      console.error('Error removing item:', err);
    }
  };

  const handleClearCart = async () => {
    try {
      await axios.delete(`${API_URL}/cart`);
      await fetchCartData();
    } catch (err) {
      console.error('Error clearing cart:', err);
    }
  };

  return (
    <div>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
        cartCount={summary.totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="container">
        {loading ? (
          <p style={{ textAlign: 'center', marginTop: '3rem' }}>Loading products...</p>
        ) : products.length === 0 ? (
          <p style={{ textAlign: 'center', marginTop: '3rem' }}>No products found.</p>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        summary={summary}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
