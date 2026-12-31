import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export function HeroBanner() {
  return (
    <section
      className="hero-banner"
      aria-label="Refurbished IT Equipment Hero"
      style={{ backgroundImage: "url('/images/hero-bg.png')" }}
    >
      <div className="hero-banner__navy-tint" aria-hidden="true" />
      <div className="hero-banner__green-band" aria-hidden="true" />

      <div className="hero-banner__content">
        <motion.h1
          className="hero-banner__title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <strong>REFURBISHED</strong> I.T. <strong>EQUIPMENT</strong>
        </motion.h1>

        <motion.p
          className="hero-banner__subtitle"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
        >
          {siteConfig.shortTagline}
        </motion.p>
      </div>
    </section>
  );
}
