import React from 'react';
import { motion } from 'framer-motion';

export function PageHero({
  title,
  strongTitle,
  subtitle,
  backgroundImage = '/images/hero-bg.png',
  eyebrow,
  children,
}) {
  return (
    <section
      className="hero-banner page-hero"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="hero-banner__navy-tint" aria-hidden="true" />
      <div className="hero-banner__green-band" aria-hidden="true" />
      <div className="hero-banner__content">
        {eyebrow && (
          <motion.span
            className="page-hero__eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          className="hero-banner__title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {strongTitle ? (
            <>
              <strong>{strongTitle}</strong> {title}
            </>
          ) : (
            <strong>{title}</strong>
          )}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="hero-banner__subtitle"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          >
            {subtitle}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
