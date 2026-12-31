import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Building2,
  Leaf,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { ExperienceBadge } from '../components/shared/ExperienceBadge';
import { CustomerLogoCarousel } from '../components/shared/CustomerLogoCarousel';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';
import { TrustBanner } from '../components/shared/TrustBanner';
import { ContactMessageForm } from '../components/shared/ContactMessageForm';
import { BrandLogo } from '../components/BrandLogo';

const trustReasons = [
  { icon: SlidersHorizontal, title: 'Bespoke Service', desc: 'Flexible collections, grading, and refurbishment rollouts built around your operational timetable.' },
  { icon: ShieldCheck, title: 'Fully Compliant', desc: 'Audited ISO 9001, 14001 & 27001 management systems with full GDPR and WEEE paperwork.' },
  { icon: Lock, title: 'Secure Disposal Processes', desc: 'DBS-checked drivers, GPS-tracked transport, and serialised data destruction certificates.' },
  { icon: Award, title: 'Industry Expertise', desc: `Supporting UK businesses, schools, and charities since ${siteConfig.establishedSince}.` },
  { icon: Building2, title: 'First Class Facilities', desc: 'Dedicated CCTV-monitored Stockport workshop equipped for diagnostics, wiping, and bulk repair.' },
  { icon: Leaf, title: 'Eco-Friendly', desc: 'Reuse-first processing and zero-direct-landfill recycling backed by Scope 3 carbon reports.' },
];

export function AboutPage() {
  return (
    <main>
      <PageHero
        title="About Us"
        subtitle="The Path to Net Zero starts with Us"
        backgroundImage="/images/services-city-bg.png"
      />

      <section className="what-we-provide circuit-bg">
        <div className="container">
          <div className="what-we-provide__grid">
            <div className="what-we-provide__copy">
              <span className="eyebrow">WHO WE ARE</span>
              <h2 className="what-we-provide__lead" style={{ fontSize: 30 }}>
                More About {siteConfig.companyName}
              </h2>
              <p>
                {siteConfig.companyName} is a UK specialist in sustainable IT managed
                services, helping organisations retire, repair, refurbish, and remarket
                hardware with zero compromise on data security.
              </p>
              <p>
                Since {siteConfig.establishedSince}, we have partnered with over 4,000
                organisations across the UK — combining ISO-accredited governance,
                transparent remarketing rebates, and genuine Microsoft refurbishment standards.
              </p>
              <p>
                Every laptop, desktop, server, and monitor passing through our facility is
                tracked by serial number so clients receive complete GDPR, WEEE, and ESG
                carbon-avoidance documentation.
              </p>
            </div>
            <div className="what-we-provide__media">
              <div className="what-we-provide__photo-wrap">
                <img
                  src="/images/news-gdsa.png"
                  alt={`${siteConfig.companyName} operations`}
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
          <div className="section-heading section-heading--center" style={{ marginBottom: 42 }}>
            <span className="eyebrow">FULLY ACCREDITED</span>
            <h2 className="reliable-tech__title">
              <strong>Why Trust</strong> Us?
            </h2>
          </div>

          <div className="light-card-grid">
            {trustReasons.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  className="light-feature-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <span className="light-feature-card__icon">
                    <Icon size={24} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <CustomerLogoCarousel />

      <section className="about-contact-strip circuit-bg">
        <div className="container">
          <div className="contact-split-card">
            <div className="contact-split-card__brand">
              <BrandLogo footer />
              <p>
                Speak with our friendly specialists to arrange a compliant collection, bulk
                hardware order, or carbon-saving consultation.
              </p>
            </div>
            <div className="contact-split-card__form">
              <h3>Get in touch with us!</h3>
              <p className="contact-split-card__sub">
                Tell us a little about your requirements and our team will respond promptly.
              </p>
              <ContactMessageForm idPrefix="about-contact" />
            </div>
          </div>
        </div>
      </section>

      <LatestNewsStrip />
      <TrustBanner showCta />
    </main>
  );
}
