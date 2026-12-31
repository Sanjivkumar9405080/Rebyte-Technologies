import React from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Cog,
  Globe,
  PoundSterling,
  Recycle,
  ShieldCheck,
} from 'lucide-react';
import { benefitsItems } from '../data/siteData';

const iconMap = {
  Cog,
  Recycle,
  BadgeCheck,
  PoundSterling,
  ShieldCheck,
  Globe,
};

export function ServicesBenefits() {
  return (
    <section
      id="services-benefits"
      className="services-benefits"
      aria-label="Services and Benefits"
      style={{ backgroundImage: "url('/images/services-city-bg.png')" }}
    >
      <div className="services-benefits__overlay" aria-hidden="true" />
      <div className="container services-benefits__content">
        <div className="benefits-grid">
          {benefitsItems.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Cog;
            return (
              <motion.article
                key={item.id}
                className="benefit-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.1 + (idx >= 3 ? 0.12 : 0) }}
              >
                <div className="benefit-card__icon" aria-hidden="true">
                  <IconComponent size={item.id === 'certified-quality' ? 40 : 48} strokeWidth={1.6} />
                </div>
                <h3 className="benefit-card__title">{item.title}</h3>
                <p className="benefit-card__desc">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
