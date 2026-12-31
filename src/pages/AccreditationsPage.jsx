import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';
import { TrustBanner } from '../components/shared/TrustBanner';

export function AccreditationsPage() {
  return (
    <main>
      <PageHero
        title="Accreditations"
        subtitle="Independent ISO certifications, data-security approvals, and environmental licences backing every service we deliver"
        backgroundImage="/images/why-choose-bg.png"
      />

      <section className="light-grid-section circuit-bg">
        <div className="container">
          <div className="section-heading section-heading--center" style={{ marginBottom: 46, maxWidth: 780, marginInline: 'auto' }}>
            <span className="eyebrow">FULLY ACCREDITED</span>
            <h2 className="reliable-tech__title">
              <strong>Our</strong> Accreditations &amp; Licences
            </h2>
            <p className="reliable-tech__subtitle">
              {siteConfig.companyName} operates under strict UK GDPR, NQA-audited ISO
              management systems, Microsoft Registered Refurbisher standards, and Environment
              Agency waste licensing.
            </p>
            {siteConfig.demoNotice?.enabled && (
              <p className="demo-disclaimer-line" style={{ marginTop: 10 }}>
                {siteConfig.demoNotice.accreditationsDisclaimer}
              </p>
            )}
          </div>

          <div className="light-card-grid">
            {siteConfig.accreditations.map((item, idx) => (
              <motion.article
                key={item.code}
                className="accreditation-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div
                  className="accreditation-seal"
                  style={{ backgroundColor: item.badgeColor }}
                >
                  <ShieldCheck size={20} />
                  <span>{item.code}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <LatestNewsStrip />
      <TrustBanner showCta />
    </main>
  );
}
