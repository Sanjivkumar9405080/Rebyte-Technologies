import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cpu,
  HardDrive,
  Leaf,
  Monitor,
  ShieldCheck,
  X,
} from 'lucide-react';

const categoryToShopSlug = {
  laptops: 'laptops',
  pcs: 'desktops',
  monitors: 'monitors',
  'gaming-pcs': 'gaming-pcs',
};

export function ProductDetailModal({ category, onClose, onEnquire }) {
  const [selectedModel, setSelectedModel] = useState(null);

  useEffect(() => {
    setSelectedModel(null);
  }, [category]);

  useEffect(() => {
    if (!category) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [category, onClose]);

  const handleModelEnquiry = (model) => {
    onEnquire(
      'Refurbished IT Equipment',
      `I would like a quote for ${model.name} (${model.sku}, ${model.grade}, £${model.price} ex VAT). Please also include a free carbon-saving calculation.`
    );
  };

  const handleCategoryEnquiry = () => {
    onEnquire(
      'Refurbished IT Equipment',
      `I am interested in refurbished ${category.title}. Please share current bulk availability, pricing, and carbon-saving estimates.`
    );
  };

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            className="product-modal"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className="product-modal__hero circuit-bg">
              <div className="product-modal__hero-img-wrap">
                <img src={category.image} alt={`Refurbished ${category.title}`} />
              </div>
              <div className="product-modal__hero-info">
                <span className="eyebrow">REFURBISHED HARDWARE</span>
                <h2 id="product-modal-title">{category.title}</h2>
                <p>{category.summary}</p>
                <div className="product-modal__badges">
                  <span className="meta-pill">
                    <ShieldCheck size={14} /> {category.warranty}
                  </span>
                  <span className="meta-pill meta-pill--green">
                    <Leaf size={14} /> ~{category.co2SavedKg}kg CO₂e saved / unit
                  </span>
                  <span className="meta-pill">{category.stockCount} in stock</span>
                </div>
              </div>
            </div>

            <div className="product-modal__body">
              {selectedModel ? (
                <div className="model-detail">
                  <button
                    type="button"
                    className="back-link-btn"
                    onClick={() => setSelectedModel(null)}
                  >
                    <ArrowLeft size={15} /> Back to all {category.title}
                  </button>

                  <div className="model-detail__head">
                    <div>
                      <span className="model-sku">SKU: {selectedModel.sku} · {selectedModel.grade}</span>
                      <h3>{selectedModel.name}</h3>
                    </div>
                    <div className="model-detail__price-box">
                      <span className="price-current">£{selectedModel.price}</span>
                      <span className="price-was">New: £{selectedModel.originalPrice}</span>
                      <span className="price-save">
                        Save {Math.round(((selectedModel.originalPrice - selectedModel.price) / selectedModel.originalPrice) * 100)}%
                      </span>
                    </div>
                  </div>

                  <div className="spec-grid">
                    <div className="spec-item">
                      <Cpu size={16} />
                      <div>
                        <span className="spec-label">Processor / Feature</span>
                        <span className="spec-value">{selectedModel.cpu}</span>
                      </div>
                    </div>
                    <div className="spec-item">
                      <HardDrive size={16} />
                      <div>
                        <span className="spec-label">Memory / Hub</span>
                        <span className="spec-value">{selectedModel.ram}</span>
                      </div>
                    </div>
                    <div className="spec-item">
                      <HardDrive size={16} />
                      <div>
                        <span className="spec-label">Storage / Resolution</span>
                        <span className="spec-value">{selectedModel.storage}</span>
                      </div>
                    </div>
                    <div className="spec-item">
                      <Monitor size={16} />
                      <div>
                        <span className="spec-label">Display / Graphics</span>
                        <span className="spec-value">{selectedModel.display}</span>
                      </div>
                    </div>
                    <div className="spec-item">
                      <ShieldCheck size={16} />
                      <div>
                        <span className="spec-label">OS / Connectivity</span>
                        <span className="spec-value">{selectedModel.os}</span>
                      </div>
                    </div>
                    <div className="spec-item">
                      <Leaf size={16} />
                      <div>
                        <span className="spec-label">Estimated CO₂e Saved</span>
                        <span className="spec-value">{selectedModel.co2Saved} kg vs new</span>
                      </div>
                    </div>
                  </div>

                  <div className="model-detail__actions">
                    <button
                      type="button"
                      className="enquiry-submit-btn"
                      onClick={() => handleModelEnquiry(selectedModel)}
                    >
                      ENQUIRE ABOUT THIS DEVICE
                    </button>
                    <p className="model-stock-note">
                      {selectedModel.stock} units currently tested &amp; ready for dispatch · {selectedModel.warranty} warranty
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="product-highlights">
                    {category.highlights.map((item) => (
                      <li key={item}>
                        <Check size={15} /> {item}
                      </li>
                    ))}
                  </ul>

                  <div className="model-list-header">
                    <h3>Available Sample Stock ({category.models.length} Featured)</h3>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <Link
                        to={`/shop?category=${categoryToShopSlug[category.id] || 'all'}`}
                        className="model-btn-enquire"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5, borderRadius: 8, padding: '8px 14px' }}
                        onClick={onClose}
                      >
                        Browse in Shop <ArrowRight size={14} />
                      </Link>
                      <button
                        type="button"
                        className="secondary-outline-btn"
                        onClick={handleCategoryEnquiry}
                      >
                        Request Bulk Quote
                      </button>
                    </div>
                  </div>

                  <div className="model-grid">
                    {category.models.map((model) => (
                      <div key={model.sku} className="model-card">
                        <div className="model-card__top">
                          <span className="model-grade-badge">{model.grade}</span>
                          <span className="model-stock-tag">{model.stock} in stock</span>
                        </div>
                        <h4 className="model-card__name">{model.name}</h4>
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
                              onClick={() => setSelectedModel(model)}
                            >
                              Full Specs
                            </button>
                            <button
                              type="button"
                              className="model-btn-enquire"
                              onClick={() => handleModelEnquiry(model)}
                            >
                              Enquire
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
