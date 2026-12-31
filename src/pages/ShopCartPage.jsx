import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ShopCartPage({ onOpenQuote }) {
  const { items, subtotal, totalCo2Saved, updateQty, removeItem, clearCart } = useCart();
  const [instructions, setInstructions] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);

  const handleRequestCartQuote = () => {
    const summary = items
      .map((item) => `${item.quantity}x ${item.sku} (${item.name}) - £${(item.price * item.quantity).toFixed(2)}`)
      .join('\n');
    onOpenQuote(
      'Refurbished IT Equipment',
      `Shopping Cart Quote Request:\n${summary}\n\nEstimated Total (ex VAT): £${subtotal.toFixed(2)}\nEstimated CO₂e Saved: ${totalCo2Saved}kg${instructions ? `\nNotes: ${instructions}` : ''}`
    );
    setQuoteSent(true);
  };

  return (
    <main className="shop-cart-page circuit-bg">
      <div className="container">
        <div className="cart-header">
          <div>
            <Link to="/shop" className="back-link-btn">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
            <h1>Your Cart</h1>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="shop-empty-state">
            <ShoppingBag size={42} style={{ color: '#3E765D', marginBottom: 10 }} />
            <h3>Your cart is currently empty</h3>
            <p>Browse our certified refurbished laptops, PCs, monitors, and gaming systems.</p>
            <Link to="/shop" className="navy-cta-btn">
              Browse Equipment
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-table-card">
              <div className="cart-table-head">
                <span>Product</span>
                <span>Quantity</span>
                <span>Total</span>
              </div>

              {items.map((item) => (
                <div key={item.slug} className="cart-row">
                  <div className="cart-product">
                    <Link to={`/shop/product/${item.slug}`} className="cart-thumb">
                      <img src={item.image} alt={item.name} />
                    </Link>
                    <div>
                      <Link to={`/shop/product/${item.slug}`} className="cart-title">
                        {item.name}
                      </Link>
                      <span className="cart-meta">
                        {item.sku} · {item.condition} · £{item.price.toFixed(2)} each
                      </span>
                    </div>
                  </div>

                  <div className="cart-qty-col">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => updateQty(item.slug, item.quantity - 1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateQty(item.slug, item.quantity + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeItem(item.slug)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="cart-line-total">
                    £{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}

              <div className="cart-notes">
                <label htmlFor="cart-notes-input">Order special instructions</label>
                <textarea
                  id="cart-notes-input"
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Optional delivery instructions, imaging requests, or bulk quote notes..."
                  className="enquiry-input enquiry-textarea"
                />
              </div>
            </div>

            <aside className="cart-summary-card">
              <h2>Quote Summary</h2>
              <div className="cart-summary-line">
                <span>Estimated subtotal (ex VAT)</span>
                <strong>£{subtotal.toFixed(2)}</strong>
              </div>
              <div className="cart-summary-line cart-summary-line--eco">
                <span><Leaf size={15} /> Estimated CO₂e avoided</span>
                <strong>{totalCo2Saved} kg</strong>
              </div>
              <p className="cart-summary-note">
                This is a frontend prototype — no payment is taken online. Request a tailored
                business quote including bulk discounts and delivery options.
              </p>

              <button
                type="button"
                className="enquiry-submit-btn"
                onClick={handleRequestCartQuote}
              >
                REQUEST A QUOTE
              </button>

              {quoteSent && (
                <p className="cart-quote-confirm">
                  <CheckCircle2 size={15} /> Quote form pre-filled with your cart items.
                </p>
              )}

              <button type="button" className="cart-clear-btn" onClick={clearCart}>
                Clear Cart
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
