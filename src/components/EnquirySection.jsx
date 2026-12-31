import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { EnquiryForm } from './EnquiryForm';

export function EnquirySection({ prefillService, prefillMessage }) {
  return (
    <section
      id="enquiry"
      className="enquiry-section"
      aria-labelledby="enquiry-section-heading"
    >
      <div className="container">
        <div className="enquiry-section__grid">
          <motion.div
            className="enquiry-section__info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <span className="enquiry-section__eyebrow">GET IN TOUCH</span>
            <h2 id="enquiry-section-heading" className="enquiry-section__title">
              Ready to Upgrade to <strong>Refurbished IT?</strong>
            </h2>
            <p className="enquiry-section__desc">
              Request a tailored quote for refurbished laptops, PCs, monitors, or gaming rigs —
              and ask us for a free carbon-saving calculation for your organisation.
            </p>

            <ul className="enquiry-contact-list">
              <li>
                <span className="enquiry-contact-icon">
                  <Phone size={18} />
                </span>
                <div>
                  <strong>Call Our Team</strong>
                  <span>{siteConfig.contact.phone}</span>
                </div>
              </li>
              <li>
                <span className="enquiry-contact-icon">
                  <Mail size={18} />
                </span>
                <div>
                  <strong>Email Sales</strong>
                  <span>{siteConfig.contact.email}</span>
                </div>
              </li>
              <li>
                <span className="enquiry-contact-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Head Office &amp; Workshop</strong>
                  <span>
                    {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                  </span>
                </div>
              </li>
              <li>
                <span className="enquiry-contact-icon">
                  <Clock size={18} />
                </span>
                <div>
                  <strong>Opening Hours</strong>
                  <span>{siteConfig.contact.hours}</span>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="enquiry-section__card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="enquiry-section__card-head">
              <h3>Request Your Quote</h3>
              <p>Tell us what you need and a member of our team will be in touch shortly.</p>
            </div>
            <EnquiryForm
              idPrefix="inline-quote"
              initialService={prefillService}
              initialMessage={prefillMessage}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
