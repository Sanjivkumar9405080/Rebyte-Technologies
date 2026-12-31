import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function TrustBanner({ showCta = true }) {
  return (
    <>
      <section className="trust-process circuit-bg">
        <div className="container-narrow trust-process__inner">
          <span className="eyebrow">TRUST OUR PROCESS</span>
          <h2 className="trust-process__title">
            Everything we do, <strong>Starts with you!</strong>
          </h2>
          <p className="trust-process__sub">
            Certified security, transparent asset tracking, and measurable sustainability
            reporting on every collection, repair, and refurbishment order.
          </p>
        </div>
      </section>

      {showCta && (
        <section
          className="estate-cta"
          style={{ backgroundImage: "url('/images/cta-office-bg.png')" }}
        >
          <div className="estate-cta__overlay" aria-hidden="true" />
          <div className="container-narrow estate-cta__content">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45 }}
            >
              Let us take care of your I.T. Estate — <strong>the sustainable way</strong>
            </motion.h2>
            <p>
              Speak to our specialists about secure disposal, repairs, remarketing, or
              refurbished fleet rollouts tailored to your organisation.
            </p>
            <div className="estate-cta__actions">
              <Link to="/get-in-touch" className="navy-cta-btn">
                GET IN TOUCH
              </Link>
              <Link to="/services" className="outline-light-btn">
                EXPLORE SERVICES
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
