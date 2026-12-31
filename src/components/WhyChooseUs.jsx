import React from 'react';
import { motion } from 'framer-motion';

export function WhyChooseUs({ onViewAccreditations }) {
  return (
    <section
      id="why-choose-us"
      className="why-choose-us"
      aria-labelledby="why-choose-heading"
      style={{ backgroundImage: "url('/images/why-choose-bg.png')" }}
    >
      <div className="why-choose-us__overlay" aria-hidden="true" />
      <div className="container-narrow why-choose-us__content">
        <motion.span
          className="why-choose-us__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
        >
          WHY CHOOSE US
        </motion.span>

        <motion.h2
          id="why-choose-heading"
          className="why-choose-us__title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.06 }}
        >
          <strong>HIGH-QUALITY</strong> AND <strong>RELIABLE</strong> REFURBISHED
        </motion.h2>

        <motion.h3
          className="why-choose-us__subtitle"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.12 }}
        >
          IT EQUIPMENT - <strong>AVAILABLE NOW</strong>
        </motion.h3>

        <motion.div
          className="why-choose-us__copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.18 }}
        >
          <p>
            Every piece of equipment we offer undergoes rigorous testing and is refurbished
            using original parts, guaranteeing it performs just like new. Plus, with
            manufacturer-backed warranties, you can shop confidently, knowing your investment
            is protected. We also offer flexible services, including fast shipping within
            the UK and EU, easy returns and expert guidance.
          </p>
          <p>
            We can also work with you to help you decide whether to repair, refurbish or
            redeploy your IT assets. By extending the life-cycle of your IT equipment,
            you&apos;re not just saving money, you&apos;re also reducing electronic waste and
            contributing to a sustainable future.
          </p>
        </motion.div>

        <motion.button
          type="button"
          className="navy-cta-btn"
          onClick={onViewAccreditations}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.24 }}
        >
          VIEW OUR ACCREDITATIONS
        </motion.button>
      </div>
    </section>
  );
}
