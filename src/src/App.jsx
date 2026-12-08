import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { products, categories } from './data/products.js';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [cartOpen, setCartOpen] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
    );
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, category, sort]);

  return (
    <div id="top">
      <Header query={query} onQuery={setQuery} onOpenCart={() => setCartOpen(true)} />

      <main className="container">
        <section className="hero">
          <h1>Everyday gear, nicely made.</h1>
          <p>Audio, desk setups, bags and wearables – {products.length} products picked for daily use.</p>
        </section>

        <div className="toolbar">
          <div className="chips" role="tablist" aria-label="Categories">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={c === category}
                className={`chip ${c === category ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="sort">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        <p className="result-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'product' : 'products'}
        </p>

        {visible.length ? (
          <div className="grid">
            {visible.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="no-results">
            <p className="empty-title">No products match “{query}”</p>
            <p>Try a different word or clear the category filter.</p>
            <button className="btn" onClick={() => { setQuery(''); setCategory('All'); }}>Reset filters</button>
          </div>
        )}
      </main>

      <footer className="footer">ShopNest – a demo project built with React and Vite.</footer>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
