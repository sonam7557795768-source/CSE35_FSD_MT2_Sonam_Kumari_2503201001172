const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5000;
const DUMMY_API = 'https://dummyjson.com/products';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory cart storage
let cart = [];

// ================= PRODUCT APIs =================

// 1. GET /products - Get all products
app.get('/products', async (req, res) => {
  try {
    const response = await axios.get(DUMMY_API);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// 2. GET /products/search?q=phone - Search products (MUST be before /:id)
app.get('/products/search', async (req, res) => {
  const query = req.query.q || '';
  try {
    const response = await axios.get(`${DUMMY_API}/search?q=${encodeURIComponent(query)}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search products' });
  }
});

// 3. GET /products/:id - Get product by id
app.get('/products/:id', async (req, res) => {
  try {
    const response = await axios.get(`${DUMMY_API}/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    res.status(404).json({ error: 'Product not found' });
  }
});

// ================= CART APIs =================

// 4. GET /cart/summary - Cart summary (MUST be before /cart/:id if any)
app.get('/cart/summary', (req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.10; // 10% tax
  const grandTotal = subtotal + tax;

  res.json({
    totalItems,
    subtotal: Number(subtotal.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2))
  });
});

// 5. GET /cart - Show cart
app.get('/cart', (req, res) => {
  res.json(cart);
});

// 6. POST /cart - Add item
app.post('/cart', (req, res) => {
  const { id, title, price, thumbnail, quantity = 1 } = req.body;
  if (!id || !title || price === undefined) {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  const existingItem = cart.find((item) => item.id === id);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id, title, price, thumbnail, quantity });
  }

  res.status(201).json({ message: 'Item added to cart', cart });
});

// 7. PUT /cart/:id - Update quantity
app.put('/cart/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);
  const { quantity } = req.body;

  const item = cart.find((i) => i.id === productId);
  if (!item) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  if (quantity <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  } else {
    item.quantity = quantity;
  }

  res.json({ message: 'Cart updated', cart });
});

// 8. DELETE /cart/:id - Delete single item
app.delete('/cart/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);
  cart = cart.filter((item) => item.id !== productId);
  res.json({ message: 'Item removed from cart', cart });
});

// 9. DELETE /cart - Delete entire cart
app.delete('/cart', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared', cart });
});

app.listen(PORT, () => {
  console.log(`Express backend running at http://localhost:${PORT}`);
});