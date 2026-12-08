# ShopNest – React E-commerce Demo

A responsive e-commerce front end built with **React, JavaScript, HTML and CSS** (bundled with Vite).

## Features
- Product listing with category filter and sorting (price, rating)
- Live search across name, category and description
- Shopping cart drawer: add, change quantity, remove, subtotal
- Cart saved in `localStorage`, so it survives a page refresh
- Responsive layout for phone, tablet and desktop
- Keyboard accessible (focus styles, Esc closes the cart, ARIA labels)

## Getting started
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Project structure
```
src/
  components/   Header, ProductCard, CartDrawer
  context/      CartContext (useReducer + localStorage)
  data/         products.js (sample catalogue)
  App.jsx       search / filter / sort state
  styles.css    all styling
```

## Deploy on GitHub Pages
1. Push this repo to GitHub (branch `main`).
2. In the repo go to **Settings → Pages → Source → GitHub Actions**.
3. Every push to `main` builds and publishes the site automatically.

## Ideas to extend
- Product detail page (React Router)
- Real products from an API or JSON server
- Wishlist, coupon codes, real checkout (Stripe / Razorpay)
