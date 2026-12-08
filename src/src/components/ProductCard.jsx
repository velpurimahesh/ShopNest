import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils.js';

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="card">
      <div className="card-img" style={{ background: product.tint }} aria-hidden="true">
        <span>{product.emoji}</span>
      </div>
      <div className="card-body">
        <p className="card-cat">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="card-desc">{product.desc}</p>
        <p className="card-rating" aria-label={`Rated ${product.rating} out of 5`}>★ {product.rating}</p>
        <div className="card-foot">
          <strong>{formatPrice(product.price)}</strong>
          <button className={`btn ${added ? 'btn-done' : ''}`} onClick={handleAdd}>
            {added ? 'Added' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
