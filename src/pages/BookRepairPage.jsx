import React from 'react';
import { Clock, ShieldCheck, Wrench } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { ContactMessageForm } from '../components/shared/ContactMessageForm';
import { CustomerLogoCarousel } from '../components/shared/CustomerLogoCarousel';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';
import { TrustBanner } from '../components/shared/TrustBanner';
import { BrandLogo } from '../components/BrandLogo';

export function BookRepairPage() {
  return (
    <main>
      <PageHero
        title="BOOK A REPAIR"
        subtitle="Fill in the form below with all required details and our engineering team will respond promptly."
        backgroundImage="/images/repair-engineer.jpg"
      />

      <section className="about-contact-strip circuit-bg">
        <div className="container">
          <div className="contact-split-card">
            <div className="contact-split-card__brand">
              <BrandLogo footer />
              <p>
                Once your repair booking is submitted, you receive a booking reference,
                workshop instructions, and our courier address label. Need urgent support?
                Call <strong>{siteConfig.contact.phone}</strong>.
              </p>
              <div className="contact-split-meta">
                <span><Wrench size={15} /> Laptops, PCs, Tablets &amp; Smartphones</span>
                <span><Clock size={15} /> Typical 3–5 Working Day Turnaround</span>
                <span><ShieldCheck size={15} /> Quality OEM Parts &amp; Warranty</span>
              </div>
            </div>

            <div className="contact-split-card__form">
              <h2>Book Your Workshop Repair</h2>
              <p className="contact-split-card__sub">
                Tell us which device needs attention — single items or bulk business fleets welcome.
              </p>
              <ContactMessageForm
                defaultService="Asset Repair"
                submitLabel="Send Message"
                mode="repair"
                idPrefix="book-repair"
              />
            </div>
          </div>
        </div>
      </section>

      <CustomerLogoCarousel />
      <TrustBanner showCta={false} />
      <LatestNewsStrip />
    </main>
  );
}
