import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 9h3V5h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3.2l.8-4H13v-2c0-.6.4-1 1-1Z" />
      </svg>
    );
  }
  if (type === 'linkedin') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.5 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM4.8 10h3.4v10H4.8V10Zm5.5 0h3.2v1.4h.05c.45-.85 1.55-1.75 3.2-1.75 3.4 0 4.05 2.24 4.05 5.15V20h-3.4v-4.6c0-1.1-.02-2.5-1.52-2.5-1.53 0-1.76 1.2-1.76 2.42V20h-3.4V10Z" />
      </svg>
    );
  }
  if (type === 'instagram') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return <Mail size={16} aria-hidden="true" />;
}

const legalMenus = [
  {
    label: 'Terms & Conditions',
    to: '/terms-and-conditions',
    items: [
      { label: 'The Sale of Goods', to: '/terms-and-conditions/sale-of-goods' },
      { label: 'ITAD Services', to: '/terms-and-conditions/itad-services' },
      { label: 'IT Repairs', to: '/terms-and-conditions/it-repairs' },
    ],
  },
  {
    label: 'Policies',
    to: '/policies',
    items: [
      { label: 'Privacy Policy', to: '/policies/privacy-policy' },
      { label: 'Data Protection Policy', to: '/policies/data-protection-policy' },
      { label: 'Corporate Social Responsibility', to: '/policies/corporate-social-responsibility' },
      { label: 'Anti-Bribery & Corruption', to: '/policies/anti-bribery-corruption' },
    ],
  },
  {
    label: 'Data Processing Agreement',
    to: '/data-processing-agreement',
  },
];

export function Footer() {
  const navigate = useNavigate();
  const [openLegal, setOpenLegal] = useState(null);
  const [mobileLegalOpen, setMobileLegalOpen] = useState(false);

  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-legal-bar">
          <button
            type="button"
            className="footer-legal-toggle"
            aria-label="Toggle legal menu"
            aria-expanded={mobileLegalOpen}
            onClick={() => setMobileLegalOpen((prev) => !prev)}
          >
            {mobileLegalOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <ul className={`footer-legal-list ${mobileLegalOpen ? 'is-open' : ''}`}>
            {legalMenus.map((entry) => {
              const hasItems = !!entry.items;
              const isOpen = openLegal === entry.label;
              return (
                <li
                  key={entry.label}
                  className="footer-legal-item"
                  onMouseEnter={() => hasItems && setOpenLegal(entry.label)}
                  onMouseLeave={() => hasItems && setOpenLegal(null)}
                >
                  {hasItems ? (
                    <>
                      <Link
                        to={entry.to}
                        className="footer-legal-link"
                        onClick={() => setOpenLegal(null)}
                      >
                        <span>{entry.label}</span>
                        <ChevronDown size={13} />
                      </Link>
                      {isOpen && (
                        <ul className="footer-legal-dropdown">
                          {entry.items.map((sub) => (
                            <li key={sub.to}>
                              <Link
                                to={sub.to}
                                onClick={() => {
                                  setOpenLegal(null);
                                  setMobileLegalOpen(false);
                                }}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      to={entry.to}
                      className="footer-legal-link"
                      onClick={() => setMobileLegalOpen(false)}
                    >
                      {entry.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer-grid">
          <div className="footer-col footer-col--brand">
            <BrandLogo footer onClick={() => navigate('/')} />
            <p className="footer-bio">{siteConfig.description}</p>
            <div className="footer-socials" aria-label="Social Media">
              {Object.entries(siteConfig.social).map(([key, item]) =>
                item.external ? (
                  <a
                    key={key}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-social-btn"
                    aria-label={item.label}
                  >
                    <SocialIcon type={key} />
                  </a>
                ) : (
                  <Link
                    key={key}
                    to={item.url}
                    className="footer-social-btn"
                    aria-label={item.label}
                  >
                    <SocialIcon type={key} />
                  </Link>
                )
              )}
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">About</h4>
            <ul className="footer-list">
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/the-team">Team</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/accreditations">Accreditations</Link></li>
              <li><Link to="/charity-work">Charitable Work</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-list">
              <li><Link to="/data-destruction">Data Destruction</Link></li>
              <li><Link to="/it-asset-disposal-itad">IT Asset Disposal</Link></li>
              <li><Link to="/it-remarketing">IT Remarketing</Link></li>
              <li><Link to="/refurbished-it-equipment">Refurbished IT</Link></li>
              <li><Link to="/asset-repairs">IT Repairs</Link></li>
              <li><Link to="/data-centre-decommissioning">Data Centre Decommissioning</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Links</h4>
            <ul className="footer-list">
              <li><Link to="/press">News</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/book-a-repair">Book a Repair</Link></li>
              <li><Link to="/get-in-touch">Get In Touch</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-col--location">
            <h4 className="footer-heading">Location</h4>
            <Link to="/get-in-touch" className="footer-map-card">
              <div className="footer-map-card__grid" aria-hidden="true" />
              <div className="footer-map-card__pin">
                <MapPin size={22} />
              </div>
              <div className="footer-map-card__info">
                <strong>{siteConfig.companyName}</strong>
                <span>{siteConfig.contact.addressLine1}</span>
                <span>{siteConfig.contact.addressLine2}</span>
              </div>
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Copyright © {siteConfig.copyrightYear} {siteConfig.legalName}, All rights reserved.
          </p>
          <p className="footer-powered">Powered by {siteConfig.poweredBy}</p>
        </div>
      </div>
    </footer>
  );
}
