import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Leaf,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { shopCategories, shopProducts } from '../data/extraData';
import { siteConfig } from '../config/siteConfig';
import { useCart } from '../context/CartContext';

const ALL_BRANDS = Array.from(new Set(shopProducts.map((p) => p.brand))).sort();
const CONDITIONS = ['Excellent', 'Good', 'Fair'];

export function ShopPage() {
  const { addItem, itemCount } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCat = searchParams.get('category') || 'all';
  const validCat = shopCategories.some((c) => c.id === urlCat) ? urlCat : 'all';

  const [category, setCategory] = useState(validCat);
  const [query, setQuery] = useState('');
  const [availability, setAvailability] = useState('all');
  const [brand, setBrand] = useState('all');
  const [condition, setCondition] = useState('all');
  const [maxPrice, setMaxPrice] = useState(900);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    setCategory(validCat);
  }, [validCat]);

  const selectCategory = (catId) => {
    setCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = shopProducts.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (availability === 'in-stock' && p.stock === 0) return false;
      if (availability === 'out-of-stock' && p.stock > 0) return false;
      if (brand !== 'all' && p.brand !== brand) return false;
      if (condition !== 'all' && p.condition !== condition) return false;
      if (p.price > maxPrice) return false;
      if (
        q &&
        !`${p.name} ${p.brand} ${p.sku} ${p.category}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [category, query, availability, brand, condition, maxPrice, sortBy]);

  const resetFilters = () => {
    selectCategory('all');
    setQuery('');
    setAvailability('all');
    setBrand('all');
    setCondition('all');
    setMaxPrice(900);
    setSortBy('relevance');
  };

  return (
    <main className="shop-page">
      {/* Green Trust Banner inspired by atechshop.co.uk */}
      <section className="shop-trust-banner">
        <div className="container">
          <div className="shop-trust-banner__head">
            <div>
              <h1>{siteConfig.companyName} Shop</h1>
              <p>Quality-tested refurbished &amp; latest business IT — ready to dispatch.</p>
            </div>
            <Link to="/shop/cart" className="shop-cart-pill">
              <ShoppingBag size={18} />
              <span>View Cart ({itemCount})</span>
            </Link>
          </div>
          <div className="shop-trust-cards">
            <div className="shop-trust-card">
              <h3>Always the Best Price</h3>
              <p>
                Competitive pricing on enterprise refurbished hardware. Found an equivalent
                device graded identically elsewhere? Let our team review and quote.
              </p>
            </div>
            <div className="shop-trust-card">
              <h3>Quality Tested. Confidence Assured.</h3>
              <p>
                Every device passes multi-stage hardware diagnostics, certified data erasure,
                and includes a 12-month Return-to-Base warranty as standard.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="shop-main circuit-bg">
        <div className="container">
          {/* Search + Category Pills */}
          <div className="shop-search-row">
            <div className="shop-search-box">
              <Search size={18} className="shop-search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search laptops, monitors, Dell, SKU..."
                aria-label="Search shop products"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  className="shop-search-clear"
                  onClick={() => setQuery('')}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="shop-category-pills" role="tablist" aria-label="Product categories">
              {shopCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  className={`shop-filter-btn ${category === cat.id ? 'is-active' : ''}`}
                  onClick={() => selectCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Filter Bar */}
          <div className="shop-filter-bar">
            <div className="shop-filter-controls">
              <label className="shop-select-group">
                <span>Availability</span>
                <select value={availability} onChange={(e) => setAvailability(e.target.value)}>
                  <option value="all">All Stock</option>
                  <option value="in-stock">In Stock</option>
                  <option value="out-of-stock">Sold Out</option>
                </select>
              </label>

              <label className="shop-select-group">
                <span>Brand</span>
                <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                  <option value="all">All Brands</option>
                  {ALL_BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </label>

              <label className="shop-select-group">
                <span>Condition</span>
                <select value={condition} onChange={(e) => setCondition(e.target.value)}>
                  <option value="all">All Grades</option>
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label className="shop-select-group">
                <span>Max £{maxPrice}</span>
                <input
                  type="range"
                  min={80}
                  max={900}
                  step={20}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </label>

              <button type="button" className="shop-reset-btn" onClick={resetFilters}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="shop-sort-wrap">
              <span className="shop-count">
                {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
              </span>
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="shop-sort-select"
              >
                <option value="relevance">Sort: Most Relevant</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Alphabetically: A–Z</option>
                <option value="name-desc">Alphabetically: Z–A</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div className="shop-empty-state">
              <h3>No products match your filters</h3>
              <p>Try clearing your search term or expanding the price range.</p>
              <button type="button" className="navy-cta-btn" onClick={resetFilters}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="store-grid">
              {filtered.map((product) => {
                const soldOut = product.stock === 0;
                const badgeClass =
                  product.badge === 'LATEST TECH'
                    ? 'store-badge--latest'
                    : product.badge === 'BEST SELLER'
                    ? 'store-badge--best'
                    : 'store-badge--refurb';
                const condClass =
                  product.condition === 'Excellent'
                    ? 'cond-pill--excellent'
                    : product.condition === 'Good'
                    ? 'cond-pill--good'
                    : 'cond-pill--fair';

                return (
                  <article key={product.slug} className="store-card">
                    <Link to={`/shop/product/${product.slug}`} className="store-card__media">
                      <span className={`store-badge ${badgeClass}`}>{product.badge}</span>
                      {soldOut && <span className="store-soldout">Sold out</span>}
                      <img src={product.image} alt={product.name} />
                    </Link>

                    <div className="store-card__body">
                      <div className="store-card__meta-row">
                        <span className={`cond-pill ${condClass}`}>
                          • {product.condition} Condition
                        </span>
                        <span className="store-sku">{product.sku}</span>
                      </div>

                      <Link to={`/shop/product/${product.slug}`} className="store-card__title">
                        {product.name}
                      </Link>

                      <p className="store-card__eco">
                        <Leaf size={13} /> Saves ~{product.co2Saved}kg CO₂e vs new ·{' '}
                        <ShieldCheck size={13} /> 12m warranty
                      </p>

                      <div className="store-card__price-row">
                        <strong>£{product.price.toFixed(2)}</strong>
                        <span className="store-card__was">was £{product.originalPrice}</span>
                      </div>

                      <div className="store-card__actions">
                        <button
                          type="button"
                          disabled={soldOut}
                          className="store-btn-cart"
                          onClick={() => addItem(product, 1)}
                        >
                          {soldOut ? 'Sold out' : 'Add to cart'}
                        </button>
                        <Link
                          to={`/shop/product/${product.slug}`}
                          className="store-btn-view"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
