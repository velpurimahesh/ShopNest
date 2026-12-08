import { useCart } from '../context/CartContext.jsx';

export default function Header({ query, onQuery, onOpenCart }) {
  const { count } = useCart();
  return (
    <header className="header">
      <a className="logo" href="#top" aria-label="ShopNest home">
        shop<span>nest</span>
      </a>

      <div className="search">
        <label htmlFor="search" className="sr-only">Search products</label>
        <input
          id="search"
          type="search"
          placeholder="Search headphones, bags, keyboards…"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
      </div>

      <button className="cart-btn" onClick={onOpenCart} aria-label={`Open cart, ${count} items`}>
        <span aria-hidden="true">🛒</span>
        <span className="cart-label">Cart</span>
        {count > 0 && <span className="badge">{count}</span>}
      </button>
    </header>
  );
}
