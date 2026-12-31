import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  FolderCheck,
  Leaf,
  Lock,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { CustomerLogoCarousel } from '../components/shared/CustomerLogoCarousel';
import { ExperienceBadge } from '../components/shared/ExperienceBadge';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';
import { TrustBanner } from '../components/shared/TrustBanner';

const facilitySlides = [
  { src: '/images/what-we-provide-laptop.png', caption: 'Certified Refurbishment Bench' },
  { src: '/images/news-refresh.png', caption: 'Component Diagnostics & Servicing' },
  { src: '/images/news-gdsa.png', caption: 'Sustainable Corporate IT Operations' },
  { src: '/images/news-circular.png', caption: 'Remarketed Business Ultrabooks' },
];

const whyChooseCards = [
  {
    icon: Lock,
    title: 'Trusted',
    highlight: 'Security',
    desc: 'Count on our certified processes and cutting-edge technology to keep sensitive data fully protected.',
  },
  {
    icon: FolderCheck,
    title: 'Sustainable',
    highlight: 'Approach',
    desc: 'Actively reducing e-waste via recycling, refurbishments, and eco-conscious measures that benefit the planet.',
  },
  {
    icon: Users,
    title: 'Expert',
    highlight: 'Team',
    desc: 'Our professionals ensure prompt, high-quality solutions, guaranteeing optimal performance and minimal downtime.',
  },
  {
    icon: Award,
    title: 'Proven',
    highlight: 'Track Record',
    desc: 'Backed by accredited certifications, we deliver trusted, proven outcomes that meet complex industry demands.',
  },
];

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % facilitySlides.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main className="home-page">
      {/* 1. Full-width Hero Banner with animated media feel */}
      <section className="home-hero">
        <div
          className="home-hero__bg"
          style={{ backgroundImage: "url('/images/home-hero-bg.png')" }}
          aria-hidden="true"
        />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="container home-hero__content">
          <motion.h1
            className="home-hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span>YOUR PATH TO <strong>NET ZERO</strong></span>
            <br />
            <strong>STARTS</strong> <span>WITH I.T.</span>
          </motion.h1>
          <div className="home-hero__divider" aria-hidden="true" />
          <motion.p
            className="home-hero__subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            We power the circular economy with sustainable I.T. solutions
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <Link to="/about-us" className="home-hero__cta">
              FIND OUT MORE
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Customer Logo Carousel */}
      <CustomerLogoCarousel />

      {/* 3. Company Introduction Split + Rotating Gallery + Circular 11+ Badge */}
      <section className="home-intro circuit-bg">
        <div className="container home-intro__grid">
          <motion.div
            className="home-intro__copy"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">WELCOME TO {siteConfig.companyName.toUpperCase()}</span>
            <h2 className="home-intro__title">Sustainability Meets Security</h2>
            <p>
              At {siteConfig.companyName}, we specialise in sustainable IT managed services,
              helping businesses dispose, repurpose, and remarket their IT assets securely
              and responsibly.
            </p>
            <p>
              As one of the UK&apos;s leading providers of ethical IT disposal, repairs, and
              refurbishment, we&apos;ve been supporting organisations since{' '}
              <strong>{siteConfig.establishedSince}</strong>, ensuring compliance and
              sustainability every step of the way.
            </p>
            <p>
              Based at our state-of-the-art facility on the outskirts of Manchester, we use
              cutting-edge technology and certified data sanitisation to deliver an unrivalled
              service across Stockport, the wider North West, and the whole of the UK.
            </p>
            <Link to="/the-team" className="home-intro__btn">
              Learn more
            </Link>
          </motion.div>

          <motion.div
            className="home-intro__media"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="home-intro__badge-pos">
              <ExperienceBadge variant="circle" />
            </div>
            <div className="home-intro__gallery">
              <img
                src={facilitySlides[slideIdx].src}
                alt={facilitySlides[slideIdx].caption}
              />
              <div className="home-intro__dots" role="tablist" aria-label="Facility photos">
                {facilitySlides.map((s, idx) => (
                  <button
                    key={s.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIdx}
                    aria-label={s.caption}
                    className={`intro-dot ${idx === slideIdx ? 'is-active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Our Mission Banner */}
      <section
        className="mission-banner"
        style={{ backgroundImage: "url('/images/warehouse-itad.jpg')" }}
      >
        <div className="mission-banner__overlay" aria-hidden="true" />
        <div className="container-narrow mission-banner__content">
          <span className="mission-banner__eyebrow">OUR MISSION</span>
          <h2>
            Driving Sustainable Impact Through Secure, Ethical, and Innovative IT
          </h2>
          <p>
            We help organisations reduce e-waste, recover hidden hardware value, and hit net
            zero milestones without ever compromising data security or operational uptime.
          </p>
          <Link to="/about-us" className="mission-banner__btn">
            DISCOVER MORE
          </Link>
        </div>
      </section>

      {/* 5. Services Showcase Asymmetric Bento Grid */}
      <section className="services-bento circuit-bg" aria-labelledby="services-bento-heading">
        <div className="container">
          <div className="section-heading section-heading--center" style={{ marginBottom: 42 }}>
            <span className="eyebrow">OUR EXPERTISE</span>
            <h2 id="services-bento-heading" className="reliable-tech__title">
              <strong>COMPLETE</strong> I.T. LIFECYCLE SERVICES
            </h2>
          </div>

          <div className="bento-grid">
            <Link
              to="/sustainability-reporting"
              className="bento-card bento-card--wide bento-card--green"
            >
              <img src="/images/sustainability-office.jpg" alt="Sustainability reporting" className="bento-card__bg" loading="lazy" />
              <div className="bento-card__shade" />
              <div className="bento-card__body">
                <Leaf size={28} />
                <h3>SUSTAINABILITY</h3>
                <p>Scope 3 CO₂e, water &amp; landfill-diversion ESG reporting.</p>
              </div>
            </Link>

            <Link to="/data-destruction" className="bento-card bento-card--dark">
              <img src="/images/data-destruction.jpg" alt="Data destruction" className="bento-card__bg" loading="lazy" />
              <div className="bento-card__shade" />
              <div className="bento-card__body">
                <ShieldCheck size={28} />
                <h3>DATA DESTRUCTION</h3>
                <p>Certified wiping, degaussing &amp; mobile shredding.</p>
              </div>
            </Link>

            <Link to="/it-asset-disposal-itad" className="bento-card bento-card--dark">
              <img src="/images/ewaste-recycling.jpg" alt="IT asset disposal" className="bento-card__bg" loading="lazy" />
              <div className="bento-card__shade" />
              <div className="bento-card__body">
                <RefreshCw size={28} />
                <h3>I.T. ASSET DISPOSAL</h3>
                <p>Tracked, GDPR &amp; WEEE-compliant UK collections.</p>
              </div>
            </Link>

            <Link to="/data-centre-decommissioning" className="bento-card bento-card--wide bento-card--navy">
              <img src="/images/server-room.jpg" alt="Data centre decommissioning" className="bento-card__bg" loading="lazy" />
              <div className="bento-card__shade" />
              <div className="bento-card__body">
                <TrendingUp size={28} />
                <h3>DATA CENTRE DECOMMISSIONING</h3>
                <p>Zero-disruption rack clearance, audit &amp; server remarketing.</p>
              </div>
            </Link>
          </div>

          <div className="bento-bottom-row">
            <Link to="/asset-repairs" className="bento-card bento-card--dark bento-card--sm">
              <img src="/images/repair-engineer.jpg" alt="IT repairs" className="bento-card__bg" loading="lazy" />
              <div className="bento-card__shade" />
              <div className="bento-card__body">
                <Wrench size={26} />
                <h3>I.T. REPAIRS</h3>
                <p>Rapid laptop, PC, tablet &amp; mobile repairs.</p>
              </div>
            </Link>

            <Link to="/it-remarketing" className="bento-card bento-card--dark bento-card--sm">
              <img src="/images/news-circular.png" alt="IT remarketing" className="bento-card__bg" loading="lazy" />
              <div className="bento-card__shade" />
              <div className="bento-card__body">
                <TrendingUp size={26} />
                <h3>I.T. REMARKETING</h3>
                <p>Recover hidden revenue from surplus fleets.</p>
              </div>
            </Link>

            <Link to="/refurbished-it-equipment" className="bento-card bento-card--navy bento-card--sm">
              <img src="/images/cta-office-bg.png" alt="Refurbished IT equipment" className="bento-card__bg" loading="lazy" />
              <div className="bento-card__shade" />
              <div className="bento-card__body bento-card__body--with-cutout">
                <div>
                  <h3>REFURBISHED I.T.</h3>
                  <p>Warranty-backed laptops, PCs, monitors &amp; gaming rigs.</p>
                </div>
                <img
                  src="/images/products/laptop.png"
                  alt=""
                  className="bento-cutout"
                  aria-hidden="true"
                  loading="lazy"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us 2x2 Dark-Glass Grid */}
      <section
        className="home-why"
        style={{ backgroundImage: "url('/images/services-city-bg.png')" }}
      >
        <div className="home-why__overlay" aria-hidden="true" />
        <div className="container home-why__content">
          <span className="why-choose-us__eyebrow">WHY CHOOSE US</span>
          <h2 className="home-why__title">
            <strong>Secure</strong> &amp; <strong>Sustainable</strong> I.T. Solutions
          </h2>
          <p className="home-why__sub">
            With unwavering dedication to data security, environmental responsibility, and
            customer satisfaction, we offer tailored solutions that reduce e-waste, optimise
            asset value, and ensure compliance.
          </p>

          <div className="home-why__grid">
            {whyChooseCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.highlight}
                  className="home-why-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <div className="home-why-card__icon">
                    <Icon size={30} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3>
                      <strong>{card.title}</strong> {card.highlight}
                    </h3>
                    <p>{card.desc}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Latest News */}
      <LatestNewsStrip />

      {/* 8. Call to Action */}
      <TrustBanner showCta />
    </main>
  );
}
