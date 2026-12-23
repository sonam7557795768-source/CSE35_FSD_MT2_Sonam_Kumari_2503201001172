# ShopEase — Responsive Shopping Cart App

A full-stack responsive shopping cart application built with **React (Vite)** on the frontend and **Node.js + Express** on the backend.

> **Note:** No database is used in this project. Product data is fetched live via an Express proxy from `https://dummyjson.com/products`, and the shopping cart is managed in-memory on the backend.

## Features
- Browse product catalog in a responsive CSS grid
- Live product search (e.g., `phone`, `laptop`)
- Product details modal with ratings and stock info
- Slide-out cart drawer with add, update quantity, remove item, and clear cart
- Real-time cart summary (Subtotal, 10% Tax, Grand Total)

## Tech Stack
- **Frontend:** React (Vite), Axios, Lucide-react, CSS
- **Backend:** Node.js, Express, Axios (in-memory cart storage)
- **Data Source:** `https://dummyjson.com/products`

## How to Run Locally

### 1. Start the Backend
cd backend
npm install
node server.js
Runs at `http://localhost:5000`

### 2. Start the Frontend
cd frontend
npm install
npm run dev
Runs at `http://localhost:5173`

## Screenshots
Project verification screenshots (backend API response, product grid, search results, product modal, and cart summary) are included in the `Screenshots/` folder.
