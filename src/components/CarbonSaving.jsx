import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export function CarbonSaving({ onGetInTouch }) {
  return (
    <section
      id="carbon-saving"
      className="carbon-saving circuit-bg"
      aria-labelledby="carbon-saving-heading"
    >
      <div className="container-narrow carbon-saving__content">
        <span className="eyebrow">CARBON SAVING</span>

        <motion.h2
          id="carbon-saving-heading"
          className="carbon-saving__title"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <strong>EMAIL US</strong> FOR A <strong>FREE</strong> CARBON SAVING
          <br className="desktop-br" /> CALCULATION ON YOUR I.T. SALES QUOTE
        </motion.h2>

        <motion.div
          className="carbon-saving__body"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <p>
            Did you know it takes <strong>{siteConfig.carbonStats.waterLitres} litres of water</strong>{' '}
            and produces over <strong>{siteConfig.carbonStats.co2Kg}kg of CO₂e</strong> to manufacture
            just one new laptop?
          </p>
          <p>
            By choosing <strong>Refurbished</strong> IT equipment, you&apos;re not just saving
            money — you&apos;re reducing <strong>your environmental impact</strong> and helping
            to build a more sustainable future.
          </p>
          <p className="carbon-saving__closing">
            <strong>Do the right thing. Choose circular. Choose smart.</strong>
          </p>
        </motion.div>

        <motion.button
          type="button"
          className="glass-light-btn"
          onClick={onGetInTouch}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.16 }}
        >
          GET IN TOUCH!
        </motion.button>
      </div>
    </section>
  );
}
