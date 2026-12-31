import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'rebyte_shop_cart_v1';
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [items]);

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.slug === product.slug);
      if (existing) {
        return prev.map((entry) =>
          entry.slug === product.slug
            ? { ...entry, quantity: Math.min(entry.quantity + qty, product.stock) }
            : entry
        );
      }
      return [...prev, { ...product, quantity: Math.min(qty, product.stock) }];
    });
    setNotification({
      title: product.name,
      slug: product.slug,
      image: product.image,
      price: product.price,
      quantity: qty,
      timestamp: Date.now(),
    });
  };

  const updateQty = (slug, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((entry) => entry.slug !== slug));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.slug === slug
          ? { ...entry, quantity: Math.min(nextQty, entry.stock || 99) }
          : entry
      )
    );
  };

  const removeItem = (slug) => {
    setItems((prev) => prev.filter((entry) => entry.slug !== slug));
  };

  const clearCart = () => setItems([]);
  const dismissNotification = () => setNotification(null);

  const itemCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const totalCo2Saved = items.reduce(
    (sum, entry) => sum + (entry.co2Saved || 225) * entry.quantity,
    0
  );

  useEffect(() => {
    if (!notification) return undefined;
    const timer = window.setTimeout(() => setNotification(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notification]);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        totalCo2Saved,
        notification,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        dismissNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
