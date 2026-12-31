import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { shopProducts } from '../data/extraData';
import { useCart } from '../context/CartContext';

export function ShopProductPage({ onOpenQuote }) {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  const product = shopProducts.find((p) => p.slug === slug) || shopProducts[0];
  const soldOut = product.stock === 0;
  const related = shopProducts
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);
  const suggestions =
    related.length >= 2
      ? related
      : shopProducts.filter((p) => p.slug !== product.slug).slice(0, 4);

  const condClass =
    product.condition === 'Excellent'
      ? 'cond-pill--excellent'
      : product.condition === 'Good'
      ? 'cond-pill--good'
      : 'cond-pill--fair';

  return (
    <main className="shop-pdp-page circuit-bg">
      <div className="container">
        <Link to="/shop" className="back-link-btn">
          <ArrowLeft size={16} /> Back to Shop Catalogue
        </Link>

        <div className="pdp-grid">
          <div className="pdp-media">
            <span className="store-badge store-badge--refurb">{product.badge}</span>
            <img src={product.image} alt={product.name} />
          </div>

          <div className="pdp-info">
            <span className="eyebrow">
              {product.brand.toUpperCase()} · {product.sku}
            </span>
            <h1>{product.name}</h1>

            <div className="pdp-badges">
              <span className={`cond-pill ${condClass}`}>
                • {product.condition} Condition
              </span>
              <span className="meta-pill">
                <ShieldCheck size={14} /> {product.warranty}
              </span>
              <span className="meta-pill meta-pill--green">
                <Leaf size={14} /> ~{product.co2Saved}kg CO₂e saved
              </span>
            </div>

            <div className="pdp-price-block">
              <strong>£{product.price.toFixed(2)}</strong>
              <span className="pdp-was">New equivalent: £{product.originalPrice}</span>
              <span className="pdp-save">
                Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </span>
            </div>

            <p className="pdp-desc">{product.description}</p>

            <div className="pdp-spec-box">
              <h3>Key Specifications</h3>
              <dl>
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="pdp-stock-line">
              {soldOut ? 'Currently out of stock — request restock alert.' : `${product.stock} units tested & in stock for dispatch`}
            </p>

            <div className="pdp-buy-row">
              {!soldOut && (
                <div className="qty-stepper" aria-label="Quantity selector">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    <Minus size={15} />
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  >
                    <Plus size={15} />
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled={soldOut}
                className="pdp-add-btn"
                onClick={() => addItem(product, qty)}
              >
                <ShoppingBag size={17} />
                {soldOut ? 'Sold out' : 'Add to cart'}
              </button>
            </div>

            <button
              type="button"
              className="enquiry-submit-btn"
              onClick={() =>
                onOpenQuote(
                  'Refurbished IT Equipment',
                  `Quote request for ${qty}x ${product.name} (${product.sku}, £${product.price.toFixed(2)} each ex VAT). Please include a carbon-saving certificate.`
                )
              }
            >
              REQUEST A QUOTE FOR THIS ITEM
            </button>
          </div>
        </div>

        <section style={{ marginTop: 64 }}>
          <h2 className="reliable-tech__title" style={{ marginBottom: 26, fontSize: 28 }}>
            <strong>You may also</strong> like
          </h2>
          <div className="store-grid">
            {suggestions.map((item) => (
              <article key={item.slug} className="store-card">
                <Link to={`/shop/product/${item.slug}`} className="store-card__media">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="store-card__body">
                  <Link to={`/shop/product/${item.slug}`} className="store-card__title">
                    {item.name}
                  </Link>
                  <div className="store-card__price-row">
                    <strong>£{item.price.toFixed(2)}</strong>
                  </div>
                  <Link to={`/shop/product/${item.slug}`} className="store-btn-view" style={{ width: '100%', textAlign: 'center' }}>
                    View Product
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
