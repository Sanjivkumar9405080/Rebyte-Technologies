import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export function CartPopover() {
  const { notification, itemCount, dismissNotification } = useCart();

  return (
    <AnimatePresence>
      {notification && (
        <motion.aside
          className="cart-popover"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            className="cart-popover__close"
            aria-label="Close notification"
            onClick={dismissNotification}
          >
            <X size={16} />
          </button>

          <p className="cart-popover__status">
            <Check size={14} strokeWidth={3} /> Item added to your cart
          </p>

          <div className="cart-popover__product">
            <img src={notification.image} alt={notification.title} />
            <div>
              <strong>{notification.title}</strong>
              <span>£{notification.price.toFixed(2)} ex VAT</span>
            </div>
          </div>

          <div className="cart-popover__actions">
            <Link
              to="/shop/cart"
              className="cart-popover__btn-primary"
              onClick={dismissNotification}
            >
              View cart ({itemCount})
            </Link>
            <button
              type="button"
              className="cart-popover__btn-link"
              onClick={dismissNotification}
            >
              Continue shopping
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
