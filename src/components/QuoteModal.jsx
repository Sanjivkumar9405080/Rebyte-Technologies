import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

export function QuoteModal({ isOpen, onClose, initialService, initialMessage }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            className="quote-modal"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close quote modal"
            >
              <X size={20} />
            </button>

            <div className="quote-modal__header">
              <h2 id="quote-modal-title">Request Your Quote</h2>
              <p>Tell us what you need and a member of our team will be in touch shortly.</p>
            </div>

            <EnquiryForm
              idPrefix="modal-quote"
              initialService={initialService}
              initialMessage={initialMessage}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
