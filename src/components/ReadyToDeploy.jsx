import React from 'react';
import { motion } from 'framer-motion';

export function ReadyToDeploy({ onOpenQuote }) {
  return (
    <section
      id="ready-to-deploy"
      className="ready-to-deploy"
      aria-labelledby="ready-to-deploy-heading"
      style={{ backgroundImage: "url('/images/cta-office-bg.png')" }}
    >
      <div className="ready-to-deploy__overlay" aria-hidden="true" />
      <div className="container-narrow ready-to-deploy__content">
        <motion.h2
          id="ready-to-deploy-heading"
          className="ready-to-deploy__title"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          Quality Refurbished IT, Ready to Deploy
        </motion.h2>

        <motion.p
          className="ready-to-deploy__subtitle"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          Fully tested, warrantied refurbished equipment at a fraction of the cost of new.
        </motion.p>

        <div className="ready-to-deploy__cta-wrap">
          <motion.button
            type="button"
            className="deploy-cta-btn"
            onClick={onOpenQuote}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.14 }}
          >
            BROWSE &amp; ENQUIRE
          </motion.button>
        </div>
      </div>
    </section>
  );
}
