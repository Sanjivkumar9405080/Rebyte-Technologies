import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { productCategories } from '../data/siteData';

export function ReliableTech({ onSelectCategory }) {
  return (
    <section
      id="reliable-tech"
      className="reliable-tech circuit-bg"
      aria-labelledby="reliable-tech-heading"
    >
      <div className="container">
        <motion.div
          className="section-heading section-heading--center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          <span className="eyebrow">WE PROVIDE</span>
          <h2 id="reliable-tech-heading" className="reliable-tech__title">
            <strong>RELIABLE</strong> TECH
          </h2>
          <p className="reliable-tech__subtitle">
            Devices refurbished by our high-quality services
          </p>
        </motion.div>

        <div className="product-grid">
          {productCategories.map((category, index) => (
            <motion.button
              key={category.id}
              type="button"
              className={`product-card product-card--${category.id}`}
              onClick={() => onSelectCategory(category)}
              aria-label={`View ${category.title} refurbished models and specifications`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className={`product-card__img-wrap product-card__img-wrap--${category.id}`}>
                <img
                  src={category.image}
                  alt={`Refurbished ${category.title}`}
                  className="product-card__img"
                />
              </div>

              <h3 className="product-card__title">{category.title}</h3>
              <span className="product-card__hover-hint" aria-hidden="true">
                From £{category.startingPrice} · View Details <ArrowUpRight size={13} />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
