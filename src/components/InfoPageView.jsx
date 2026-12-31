import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronDown, Leaf, ShieldCheck } from 'lucide-react';
import { productCategories, subPagesContent } from '../data/siteData';

export function InfoPageView({
  route,
  onBackHome,
  onSelectCategory,
  onOpenEnquiry,
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const [shopFilter, setShopFilter] = useState('all');

  if (route === '/shop') {
    const filteredCategories =
      shopFilter === 'all'
        ? productCategories
        : productCategories.filter((c) => c.id === shopFilter);

    return (
      <main className="subpage">
        <section
          className="hero-banner"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        >
          <div className="hero-banner__navy-tint" aria-hidden="true" />
          <div className="hero-banner__green-band" aria-hidden="true" />
          <div className="hero-banner__content">
            <h1 className="hero-banner__title">
              <strong>REFURBISHED</strong> I.T. <strong>SHOP</strong>
            </h1>
            <p className="hero-banner__subtitle">
              Browse sample enterprise stock — tested, certified and ready to deploy
            </p>
          </div>
        </section>

        <section className="subpage-body circuit-bg">
          <div className="container">
            <div className="subpage-toolbar">
              <button type="button" className="back-link-btn" onClick={onBackHome}>
                <ArrowLeft size={16} /> Back to Refurbished IT Equipment
              </button>

              <div className="shop-filters" role="tablist" aria-label="Filter equipment category">
                <button
                  type="button"
                  role="tab"
                  aria-selected={shopFilter === 'all'}
                  className={`shop-filter-btn ${shopFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setShopFilter('all')}
                >
                  All Equipment
                </button>
                {productCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={shopFilter === cat.id}
                    className={`shop-filter-btn ${shopFilter === cat.id ? 'is-active' : ''}`}
                    onClick={() => setShopFilter(cat.id)}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            </div>

            {filteredCategories.map((cat) => (
              <div key={cat.id} className="shop-category-block">
                <div className="shop-category-head">
                  <div>
                    <span className="eyebrow">{cat.gradeRange}</span>
                    <h2>{cat.title}</h2>
                  </div>
                  <button
                    type="button"
                    className="secondary-outline-btn"
                    onClick={() => onSelectCategory(cat)}
                  >
                    View All {cat.title}
                  </button>
                </div>
                <div className="model-grid">
                  {cat.models.map((model) => (
                    <article key={model.sku} className="model-card model-card--shop">
                      <div className="model-card__thumb">
                        <img src={cat.image} alt={model.name} />
                      </div>
                      <div className="model-card__top">
                        <span className="model-grade-badge">{model.grade}</span>
                        <span className="model-stock-tag">
                          {model.sku} · <Leaf size={12} /> {model.co2Saved}kg CO₂e
                        </span>
                      </div>
                      <h3 className="model-card__name">{model.name}</h3>
                      <p className="model-card__spec">
                        {model.cpu} · {model.ram} · {model.storage}
                      </p>
                      <div className="model-card__bottom">
                        <div className="model-card__pricing">
                          <strong>£{model.price}</strong>
                          <span>was £{model.originalPrice}</span>
                        </div>
                        <div className="model-card__btns">
                          <button
                            type="button"
                            className="model-btn-details"
                            onClick={() => onSelectCategory(cat)}
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            className="model-btn-enquire"
                            onClick={() =>
                              onOpenEnquiry(
                                'Refurbished IT Equipment',
                                `Quote enquiry for ${model.name} (${model.sku}, £${model.price} ex VAT).`
                              )
                            }
                          >
                            Enquire
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  const page = subPagesContent[route] || subPagesContent['/about/accreditations'];

  return (
    <main className="subpage">
      <section
        className="hero-banner"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
      >
        <div className="hero-banner__navy-tint" aria-hidden="true" />
        <div className="hero-banner__green-band" aria-hidden="true" />
        <div className="hero-banner__content">
          <h1 className="hero-banner__title">
            <strong>{page.title.toUpperCase()}</strong>
          </h1>
          <p className="hero-banner__subtitle">{page.subtitle}</p>
        </div>
      </section>

      <section className="subpage-body circuit-bg">
        <div className="container-narrow">
          <div className="subpage-toolbar">
            <button type="button" className="back-link-btn" onClick={onBackHome}>
              <ArrowLeft size={16} /> Back to Refurbished IT Equipment
            </button>
            <span className="eyebrow">{page.eyebrow}</span>
          </div>

          {page.highlights && (
            <div className="subpage-stats-grid">
              {page.highlights.map((item) => (
                <motion.div
                  key={item.label}
                  className="subpage-stat-card"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <ShieldCheck size={22} className="subpage-stat-icon" />
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </motion.div>
              ))}
            </div>
          )}

          {page.sections &&
            page.sections.map((sec) => (
              <div key={sec.heading} className="subpage-card">
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </div>
            ))}

          {page.faqs && (
            <div className="faq-list">
              {page.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        className={`desktop-nav__caret ${isOpen ? 'is-rotated' : ''}`}
                      />
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          )}

          <div className="subpage-cta-box">
            <h3>Need tailored advice or a rapid quotation?</h3>
            <p>Speak directly with our specialists for pricing, bulk availability, or compliance certificates.</p>
            <button
              type="button"
              className="enquiry-submit-btn subpage-cta-btn"
              onClick={() => onOpenEnquiry('Refurbished IT Equipment', `Enquiry from the ${page.title} page.`)}
            >
              REQUEST A QUOTE
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
