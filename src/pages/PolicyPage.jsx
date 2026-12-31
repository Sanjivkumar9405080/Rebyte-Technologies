import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, ShieldCheck } from 'lucide-react';
import { policyPagesData } from '../data/extraData';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';

export function PolicyPage({ route }) {
  const page = policyPagesData[route];
  if (!page) return null;

  return (
    <main>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        backgroundImage="/images/hero-bg.png"
      />

      <section className="subpage-body circuit-bg">
        <div className="container-narrow">
          {page.links && (
            <div className="policy-hub-grid">
              {page.links.map((item) => (
                <Link key={item.to} to={item.to} className="policy-hub-card">
                  <div className="policy-hub-card__head">
                    <ShieldCheck size={20} />
                    <h3>{item.label}</h3>
                  </div>
                  <p>{item.desc}</p>
                  <span className="service-hub-card__link">
                    Read Document <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {page.sections &&
            page.sections.map((sec) => (
              <article key={sec.heading} className="subpage-card">
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </article>
            ))}

          <div className="policy-help-card">
            <div>
              <h3>Need compliance or legal assistance?</h3>
              <p>Our team is happy to provide signed certificates, MSAs, or policy copies.</p>
            </div>
            <div className="policy-help-card__meta">
              <span><Phone size={15} /> {siteConfig.contact.phone}</span>
              <span><Mail size={15} /> {siteConfig.contact.infoEmail}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
