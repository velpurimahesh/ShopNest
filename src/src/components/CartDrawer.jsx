import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils.js';

export default function CartDrawer({ open, onClose }) {
  const { items, total, setQty, remove, clear } = useCart();
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const checkout = () => {
    clear();
    setOrdered(true);
  };

  return (
    <>
      <div className={`overlay ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} aria-label="Shopping cart">
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {ordered && items.length === 0 ? (
          <div className="empty">
            <p className="empty-title">Order placed (demo)</p>
            <p>This is a demo store, so no payment was taken.</p>
            <button className="btn" onClick={() => { setOrdered(false); onClose(); }}>Keep shopping</button>
          </div>
        ) : items.length === 0 ? (
          <div className="empty">
            <p className="empty-title">Your cart is empty</p>
            <p>Add a product and it will show up here.</p>
            <button className="btn" onClick={onClose}>Browse products</button>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((i) => (
                <li key={i.id} className="cart-item">
                  <div className="cart-thumb" style={{ background: i.tint }} aria-hidden="true">{i.emoji}</div>
                  <div className="cart-info">
                    <p className="cart-name">{i.name}</p>
                    <p className="cart-price">{formatPrice(i.price)}</p>
                    <div className="qty">
                      <button onClick={() => setQty(i.id, i.qty - 1)} aria-label={`Decrease ${i.name}`}>−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} aria-label={`Increase ${i.name}`}>+</button>
                      <button className="link" onClick={() => remove(i.id)}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button className="btn btn-wide" onClick={checkout}>Place order</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
