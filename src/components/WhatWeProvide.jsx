import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export function WhatWeProvide() {
  return (
    <section
      id="what-we-provide"
      className="what-we-provide circuit-bg"
      aria-labelledby="what-we-provide-heading"
    >
      <div className="container">
        <div className="what-we-provide__grid">
          <motion.div
            className="what-we-provide__copy"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">WHAT WE PROVIDE</span>
            <h2 id="what-we-provide-heading" className="what-we-provide__lead">
              Sustainable and Cost-Effective Refurbished IT Equipment
            </h2>
            <p>Looking for high-quality IT equipment at a fraction of the cost?</p>
            <p>
              We provide businesses and consumers with <strong>expertly</strong>{' '}
              refurbished IT equipment that combines <strong>performance, reliability</strong>{' '}
              and <strong>sustainability.</strong>
            </p>
            <p>
              From laptops and desktops to gaming PCs and monitors, our{' '}
              <strong>extensive range</strong> ensures there&apos;s something for everyone.
            </p>
          </motion.div>

          <motion.div
            className="what-we-provide__media"
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <div className="what-we-provide__photo-wrap">
              <img
                src="/images/what-we-provide-laptop.png"
                alt="Close-up of professionally refurbished enterprise laptop keyboard and trackpad"
                className="what-we-provide__photo"
              />
            </div>

            <motion.div
              className="experience-badge"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.18 }}
            >
              <div className="experience-badge__circle">
                <span className="experience-badge__number">{siteConfig.establishedYears}</span>
                <span className="experience-badge__caption">
                  Years of <strong>experience</strong>
                </span>
              </div>
              <div className="experience-badge__label">
                {siteConfig.experienceBadgeTitle}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
