import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, User, X } from 'lucide-react';

export function ArticleModal({ article, onClose, onEnquire }) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <motion.article
            className="article-modal"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn modal-close-btn--light"
              onClick={onClose}
              aria-label="Close article"
            >
              <X size={20} />
            </button>

            <div className="article-modal__img-wrap">
              <img src={article.image} alt={article.title} />
            </div>

            <div className="article-modal__content">
              <span className="eyebrow">{article.category}</span>
              <h2 id="article-modal-title">{article.title}</h2>
              <div className="article-modal__meta">
                <span>
                  <User size={14} /> {article.author}
                </span>
                <span>
                  <Calendar size={14} /> {article.date} at {article.time}
                </span>
              </div>

              <div className="article-modal__body">
                {article.content.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              <div className="article-modal__cta">
                <button
                  type="button"
                  className="enquiry-submit-btn"
                  onClick={() => {
                    onClose();
                    onEnquire('Sustainability Reporting', `Following your article "${article.title}", I would like to discuss sustainable IT options.`);
                  }}
                >
                  SPEAK WITH OUR TEAM
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
