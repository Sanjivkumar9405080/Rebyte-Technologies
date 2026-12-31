import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2,
  Cable,
  CheckCircle2,
  Eraser,
  FileBarChart,
  Globe,
  Hammer,
  HardDrive,
  Keyboard,
  Laptop,
  Leaf,
  Monitor,
  MonitorSmartphone,
  Phone,
  PoundSterling,
  Printer,
  Scissors,
  Server,
  ShieldCheck,
  Smartphone,
  Tablet,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { servicePagesData } from '../data/extraData';
import { PageHero } from '../components/shared/PageHero';
import { ExperienceBadge } from '../components/shared/ExperienceBadge';
import { CustomerLogoCarousel } from '../components/shared/CustomerLogoCarousel';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';

const iconMap = {
  Building2,
  Cable,
  Eraser,
  FileBarChart,
  Globe,
  Hammer,
  HardDrive,
  Keyboard,
  Laptop,
  Leaf,
  Monitor,
  MonitorSmartphone,
  Phone,
  PoundSterling,
  Printer,
  Scissors,
  Server,
  ShieldCheck,
  Smartphone,
  Tablet,
  TrendingUp,
  Truck,
};

export function ServiceDetailPage({ route, onOpenQuote }) {
  const data = servicePagesData[route];
  if (!data) return null;

  return (
    <main>
      <PageHero
        eyebrow={data.eyebrow}
        title={data.heroTitle}
        subtitle={data.heroSubtitle}
        backgroundImage={data.heroBg}
      />

      {/* Intro 2-Col Section */}
      <section className="what-we-provide circuit-bg">
        <div className="container">
          <div className="what-we-provide__grid">
            <div className="what-we-provide__copy">
              <span className="eyebrow">{data.introEyebrow}</span>
              <h2 className="what-we-provide__lead" style={{ fontSize: 30 }}>
                {data.introTitle}
              </h2>
              {data.introParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              {data.bullets && (
                <ul className="service-check-list">
                  {data.bullets.map((b) => (
                    <li key={b}>
                      <CheckCircle2 size={17} /> {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="what-we-provide__media">
              <div className="what-we-provide__photo-wrap">
                <img
                  src={data.introImage}
                  alt={data.heroTitle}
                  className="what-we-provide__photo"
                />
              </div>
              <ExperienceBadge
                variant="pill"
                number={data.badgeNum}
                caption={data.badgeCap}
                title={data.badgeTitle}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Optional Why Section */}
      {data.whyTitle && (
        <section
          className="why-choose-us"
          style={{ backgroundImage: "url('/images/why-choose-bg.png')" }}
        >
          <div className="why-choose-us__overlay" />
          <div className="container-narrow why-choose-us__content">
            <span className="why-choose-us__eyebrow">{data.whyEyebrow}</span>
            <h2 className="why-choose-us__title">
              <strong>{data.whyTitle}</strong>
            </h2>
            <h3 className="why-choose-us__subtitle">{data.whySubtitle}</h3>
            <p className="why-choose-us__copy" style={{ marginBottom: data.whyCta ? 32 : 0 }}>
              {data.whyCopy}
            </p>
            {data.whyCta && (
              <Link to={data.whyCta.to} className="navy-cta-btn">
                {data.whyCta.label}
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Optional Service Method / Benefit Cards */}
      {data.cards && (
        <section className="light-grid-section">
          <div className="container">
            <div className="section-heading section-heading--center" style={{ marginBottom: 42 }}>
              <span className="eyebrow">SERVICE HIGHLIGHTS</span>
              <h2 className="reliable-tech__title">
                <strong>{data.gridHeading}</strong>
              </h2>
            </div>

            <div
              className={`light-card-grid ${
                data.gridColumns === 4 ? 'light-card-grid--4' : ''
              }`}
            >
              {data.cards.map((card, idx) => {
                const Icon = iconMap[card.icon] || ShieldCheck;
                return (
                  <motion.article
                    key={card.title}
                    className="light-feature-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.38, delay: idx * 0.05 }}
                  >
                    <span className="light-feature-card__icon">
                      <Icon size={24} />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Optional 10-card Asset Grid (ITAD) */}
      {data.assetItems && (
        <section className="light-grid-section">
          <div className="container">
            <div className="section-heading section-heading--center" style={{ marginBottom: 38 }}>
              <span className="eyebrow">WHAT WE ACCEPT</span>
              <h2 className="reliable-tech__title">
                <strong>{data.assetGridHeading}</strong>
              </h2>
            </div>
            <div className="asset-grid-10">
              {data.assetItems.map((asset) => {
                const Icon = iconMap[asset.icon] || Laptop;
                return (
                  <div key={asset.title} className="asset-tile">
                    <Icon size={28} />
                    <span>{asset.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Optional 8-Step Process Grid */}
      {data.steps && (
        <section className="steps-section circuit-bg">
          <div className="container">
            <div className="section-heading section-heading--center" style={{ marginBottom: 42 }}>
              <span className="eyebrow">STEP-BY-STEP PROCESS</span>
              <h2 className="reliable-tech__title">
                <strong>{data.stepsHeading}</strong>
              </h2>
            </div>
            <div className="steps-grid-8">
              {data.steps.map((step) => (
                <article key={step.num} className="step-card">
                  <span className="step-card__num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA Banner */}
      {data.ctaBanner && (
        <section
          className="mission-banner"
          style={{ backgroundImage: "url('/images/cta-office-bg.png')" }}
        >
          <div className="mission-banner__overlay" />
          <div className="container-narrow mission-banner__content">
            <h2>{data.ctaBanner.title}</h2>
            <p>{data.ctaBanner.subtitle}</p>
            {data.ctaBanner.buttonTo ? (
              <Link to={data.ctaBanner.buttonTo} className="navy-cta-btn">
                {data.ctaBanner.buttonLabel}
              </Link>
            ) : (
              <button
                type="button"
                className="navy-cta-btn"
                onClick={() =>
                  onOpenQuote(
                    data.ctaBanner.serviceName || 'Refurbished IT Equipment',
                    `Enquiry regarding ${data.heroTitle}.`
                  )
                }
              >
                {data.ctaBanner.buttonLabel}
              </button>
            )}
          </div>
        </section>
      )}

      {data.showLogos && <CustomerLogoCarousel />}
      <LatestNewsStrip />
      <TestimonialsCarousel />
    </main>
  );
}
