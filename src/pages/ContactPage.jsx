import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { ContactMessageForm } from '../components/shared/ContactMessageForm';
import { BrandLogo } from '../components/BrandLogo';

export function ContactPage() {
  return (
    <main>
      <PageHero
        title="Get in Touch"
        subtitle="Do not hesitate to get in touch with us for your requirements"
        backgroundImage="/images/cta-office-bg.png"
      />

      <section className="about-contact-strip circuit-bg">
        <div className="container">
          <div className="contact-split-card">
            <div className="contact-split-card__brand">
              <BrandLogo footer />
              <p>
                Whether you are arranging an ITAD collection, ordering refurbished hardware,
                or requesting a free carbon-saving calculation, our team responds within one
                working day.
              </p>
              <div className="contact-split-meta">
                <span><Phone size={15} /> {siteConfig.contact.phone}</span>
                <span><Mail size={15} /> {siteConfig.contact.infoEmail}</span>
                <span><Clock size={15} /> {siteConfig.contact.hours}</span>
              </div>
            </div>

            <div className="contact-split-card__form">
              <h2>Send us a message</h2>
              <p className="contact-split-card__sub">
                Fill out the quick form below and a member of our friendly team will contact
                you to arrange your IT service and answer any questions.
              </p>
              <ContactMessageForm
                defaultService="IT Recycling"
                submitLabel="Send Message"
                idPrefix="get-in-touch"
              />
            </div>
          </div>

          <div className="contact-info-trio">
            <article className="contact-info-card">
              <span className="light-feature-card__icon">
                <MapPin size={24} />
              </span>
              <h3>Head Office</h3>
              <p>
                {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
              </p>
            </article>
            <article className="contact-info-card">
              <span className="light-feature-card__icon">
                <Phone size={24} />
              </span>
              <h3>Telephone Number</h3>
              <p>{siteConfig.contact.phone}</p>
            </article>
            <article className="contact-info-card">
              <span className="light-feature-card__icon">
                <Mail size={24} />
              </span>
              <h3>Email Address</h3>
              <p>{siteConfig.contact.infoEmail}</p>
            </article>
          </div>

          <div className="location-banner">
            <div className="location-banner__grid" aria-hidden="true" />
            <div className="location-banner__pin">
              <MapPin size={30} />
            </div>
            <div>
              <h3>Visit Our Processing &amp; Remarketing Facility</h3>
              <p>
                {siteConfig.companyName} — {siteConfig.contact.addressLine1},{' '}
                {siteConfig.contact.addressLine2} ({siteConfig.contact.city})
              </p>
              <span>Mon – Fri: 8:30am – 5:30pm · By appointment for drop-offs &amp; audits</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
