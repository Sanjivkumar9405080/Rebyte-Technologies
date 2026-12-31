import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { ExperienceBadge } from '../components/shared/ExperienceBadge';
import { CircularLifecycleDiagram } from '../components/shared/CircularLifecycleDiagram';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';

export function SustainabilityPage({ onOpenQuote }) {
  return (
    <main>
      <PageHero
        title="Sustainability"
        subtitle="The Path to Net Zero starts with I.T."
        backgroundImage="/images/sustainability-office.jpg"
      />

      <section className="what-we-provide circuit-bg">
        <div className="container">
          <div className="what-we-provide__grid">
            <div className="what-we-provide__copy">
              <span className="eyebrow">OUR SUSTAINABILITY MISSION</span>
              <h2 className="what-we-provide__lead" style={{ fontSize: 32 }}>
                REPAIR, REUSE, RECYCLE
              </h2>
              <p>
                Manufacturing new laptops, desktops, and monitors drives over 75% of a
                device&apos;s lifetime carbon footprint. By keeping enterprise hardware active
                longer, {siteConfig.companyName} turns IT lifecycle decisions into verified
                climate action.
              </p>
              <p>
                Zero WEEE waste collected by our fleet is sent directly to landfill — every
                device is assessed for repair, redeployment, or certified component recovery.
              </p>
            </div>
            <div className="what-we-provide__media">
              <div className="what-we-provide__photo-wrap">
                <img
                  src="/images/news-circular.png"
                  alt="Circular IT refurbishment"
                  className="what-we-provide__photo"
                />
              </div>
              <ExperienceBadge
                variant="pill"
                number="0%"
                caption="To Landfill"
                title="ZERO Landfill — No WEEE waste is sent directly to landfill"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-why"
        style={{ backgroundImage: "url('/images/services-city-bg.png')" }}
      >
        <div className="home-why__overlay" />
        <div className="container home-why__content">
          <span className="why-choose-us__eyebrow">WHAT IS WEEE WASTE</span>
          <h2 className="home-why__title">
            <strong>WEEE WASTE</strong> IS A GROWING PROBLEM
          </h2>

          <div className="weee-stats-grid">
            <motion.div className="weee-stat" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <strong>{siteConfig.stats.globalEwasteTonnes}</strong>
              <span>Tonnes of global e-waste produced annually worldwide</span>
            </motion.div>
            <motion.div className="weee-stat" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.06 }}>
              <strong>{siteConfig.stats.projectedEwaste2050}</strong>
              <span>Projected annual e-waste tonnes by 2050 without circular IT</span>
            </motion.div>
            <motion.div className="weee-stat" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }}>
              <strong>{siteConfig.stats.ukEwasteTonnes}</strong>
              <span>Tonnes of electrical waste generated every year in the UK</span>
            </motion.div>
            <motion.div className="weee-stat" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.18 }}>
              <strong>{siteConfig.stats.ukBusinessWasteTonnes}</strong>
              <span>Tonnes of UK business electricals improperly disposed yearly</span>
            </motion.div>
          </div>
          {siteConfig.demoNotice?.enabled && siteConfig.stats.isSampleData && (
            <p className="demo-disclaimer-line demo-disclaimer-line--light">
              {siteConfig.demoNotice.statsDisclaimer}
            </p>
          )}
        </div>
      </section>

      <section className="what-we-provide circuit-bg">
        <div className="container">
          <div className="what-we-provide__grid">
            <CircularLifecycleDiagram />
            <div className="what-we-provide__copy">
              <span className="eyebrow">OUR CIRCULAR LIFECYCLE APPROACH</span>
              <h2 className="what-we-provide__lead" style={{ fontSize: 30 }}>
                Closing the Loop on Corporate I.T.
              </h2>
              <p>
                With <strong>refurbishment, remarketing,</strong> and <strong>redeployment</strong>{' '}
                at the heart of our operation, every collected asset is guided to its highest
                possible second life before recycling ever takes place.
              </p>
              <p>
                This closed-loop model lowers Scope 3 emissions, generates financial returns
                through buyback rebates, and preserves scarce global raw materials.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="carbon-saving circuit-bg">
        <div className="container-narrow carbon-saving__content">
          <span className="eyebrow">CARBON SAVING</span>
          <h2 className="carbon-saving__title">
            <strong>EMAIL US</strong> FOR A <strong>FREE</strong> CARBON SAVING
            <br className="desktop-br" /> CALCULATION ON YOUR I.T. SALES QUOTE
          </h2>
          <div className="carbon-saving__body">
            <p>
              Manufacturing just one new laptop takes{' '}
              <strong>{siteConfig.carbonStats.waterLitres} litres of water</strong> and
              produces over <strong>{siteConfig.carbonStats.co2Kg}kg of CO₂e</strong>.
            </p>
            <p className="carbon-saving__closing">
              <strong>Do the right thing. Choose circular. Choose smart.</strong>
            </p>
          </div>
          <Link to="/get-in-touch" className="glass-light-btn">
            GET IN TOUCH!
          </Link>
        </div>
      </section>

      <section
        className="mission-banner"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
      >
        <div className="mission-banner__overlay" />
        <div className="container-narrow mission-banner__content">
          <h2>Prove Your IT Sustainability Impact</h2>
          <p>
            Request an itemised ESG report detailing CO₂e avoided, water saved, and e-waste
            diverted from landfill across your collections and refurbished purchases.
          </p>
          <button
            type="button"
            className="outline-light-btn"
            onClick={() =>
              onOpenQuote(
                'Sustainability Reporting',
                'I would like to request a Sustainability Report and carbon-saving breakdown for our organisation.'
              )
            }
          >
            Request a Sustainability Report
          </button>
        </div>
      </section>

      <LatestNewsStrip />
    </main>
  );
}
