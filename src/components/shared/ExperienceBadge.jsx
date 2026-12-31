import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';

export function ExperienceBadge({
  variant = 'pill',
  title = siteConfig.experienceBadgeTitle,
  number = siteConfig.establishedYears,
  caption = 'Years of experience',
}) {
  if (variant === 'circle') {
    return (
      <motion.div
        className="exp-circle-badge"
        initial={{ opacity: 0, scale: 0.86 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      >
        <span className="exp-circle-badge__num">{number}</span>
        <span className="exp-circle-badge__cap">{caption}</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="experience-badge"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.16 }}
    >
      <div className="experience-badge__circle">
        <span className="experience-badge__number">{number}</span>
        <span className="experience-badge__caption">{caption}</span>
      </div>
      <div className="experience-badge__label">{title}</div>
    </motion.div>
  );
}
