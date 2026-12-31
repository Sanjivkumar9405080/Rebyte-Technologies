import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Laptop,
  Leaf,
  Recycle,
  RefreshCw,
  Server,
  ShieldAlert,
  Truck,
  Wrench,
} from 'lucide-react';
import { servicesHubCards } from '../data/extraData';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { ExperienceBadge } from '../components/shared/ExperienceBadge';
import { CustomerLogoCarousel } from '../components/shared/CustomerLogoCarousel';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { TrustBanner } from '../components/shared/TrustBanner';

const iconMap = {
  Truck,
  ShieldAlert,
  Server,
  Laptop,
  RefreshCw,
  Wrench,
  Recycle,
  Leaf,
};

export function ServicesHubPage() {
  return (
    <main>
      <PageHero
        title="Services"
        subtitle="Explore our complete range of sustainable IT lifecycle services"
        backgroundImage="/images/warehouse-itad.jpg"
      />

      <section className="what-we-provide circuit-bg">
        <div className="container">
          <div className="what-we-provide__grid">
            <div className="what-we-provide__copy">
              <span className="eyebrow">WHAT WE OFFER</span>
              <h2 className="what-we-provide__lead" style={{ fontSize: 30 }}>
                Complete End-to-End I.T. Asset Management
              </h2>
              <p>
                From certified data destruction and ITAD collections to rapid workshop repairs
                and refurbished fleet sales, {siteConfig.companyName} ensures your technology
                stays efficient, compliant, and ethically managed at every stage.
              </p>
              <p>
                Based in Stockport, we serve organisations across Greater Manchester, the North
                West, and nationwide across the United Kingdom.
              </p>
            </div>
            <div className="what-we-provide__media">
              <div className="what-we-provide__photo-wrap">
                <img
                  src="/images/ewaste-recycling.jpg"
                  alt="Electronic recycling and ITAD facility"
                  className="what-we-provide__photo"
                />
              </div>
              <ExperienceBadge variant="pill" />
            </div>
          </div>
        </div>
      </section>

      <section className="light-grid-section">
        <div className="container">
          <div className="services-hub-grid">
            {servicesHubCards.map((card, idx) => {
              const Icon = iconMap[card.icon] || Laptop;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: idx * 0.05 }}
                >
                  <Link to={card.route} className="service-hub-card">
                    <span className="service-hub-card__icon">
                      <Icon size={26} />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <span className="service-hub-card__link">
                      Explore Service <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="mission-banner"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
      >
        <div className="mission-banner__overlay" />
        <div className="container-narrow mission-banner__content">
          <span className="mission-banner__eyebrow">OUR MISSION</span>
          <h2>Secure, Compliant &amp; Circular IT Solutions</h2>
          <p>
            Discover how our team helps over 4,000 UK organisations protect data, recover
            asset value, and lower Scope 3 emissions.
          </p>
          <Link to="/about-us" className="mission-banner__btn">
            Discover More
          </Link>
        </div>
      </section>

      <CustomerLogoCarousel />
      <TestimonialsCarousel />
      <TrustBanner showCta />
    </main>
  );
}
