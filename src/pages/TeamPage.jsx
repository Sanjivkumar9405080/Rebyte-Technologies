import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { teamDepartments, teamMembers } from '../data/extraData';
import { PageHero } from '../components/shared/PageHero';
import { ExperienceBadge } from '../components/shared/ExperienceBadge';
import { CustomerLogoCarousel } from '../components/shared/CustomerLogoCarousel';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { TrustBanner } from '../components/shared/TrustBanner';

export function TeamPage() {
  return (
    <main>
      <PageHero
        title={`Meet the ${siteConfig.companyName.split(' ')[0]} Team`}
        subtitle="A passionate group of I.T. and sustainability experts dedicated to providing secure, ethical and innovative managed services"
        backgroundImage="/images/cta-office-bg.png"
      />

      <section className="what-we-provide circuit-bg">
        <div className="container">
          <div className="what-we-provide__grid">
            <div className="what-we-provide__copy">
              <span className="eyebrow">WHO WE ARE</span>
              <h2 className="what-we-provide__lead" style={{ fontSize: 30 }}>
                Vetted, Experienced &amp; Security-First
              </h2>
              <p>
                Every engineer, driver, and account coordinator at {siteConfig.companyName} is
                DBS-checked and trained to ISO/IEC 27001 information security standards.
              </p>
              <p>
                Whether collecting sensitive data-centre drives or refurbishing 200 student
                laptops, our specialists treat every device with traceable care and accountability.
              </p>
            </div>
            <div className="what-we-provide__media">
              <div className="what-we-provide__photo-wrap">
                <img
                  src="/images/news-refresh.png"
                  alt="Engineering workshop team"
                  className="what-we-provide__photo"
                />
              </div>
              <ExperienceBadge variant="pill" />
            </div>
          </div>
        </div>
      </section>

      <section className="light-grid-section">
        <div className="container">
          <div className="section-heading section-heading--center" style={{ marginBottom: 42 }}>
            <span className="eyebrow">LEADERSHIP</span>
            <h2 className="reliable-tech__title">
              <strong>Our</strong> Leadership Team
            </h2>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, idx) => (
              <motion.article
                key={member.name}
                className="team-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div className="team-card__avatar" style={{ backgroundColor: member.bg }}>
                  {member.initials}
                </div>
                <h3>{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p>{member.bio}</p>
              </motion.article>
            ))}
          </div>

          <div className="dept-grid">
            {teamDepartments.map((dept) => (
              <article key={dept.title} className="dept-card">
                <div className="dept-card__head">
                  <Users size={22} />
                  <h3>{dept.title}</h3>
                </div>
                <p>{dept.description}</p>
                <div className="dept-chips">
                  {dept.members.map((person) => (
                    <span key={person} className="dept-chip">
                      {person}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mission-banner"
        style={{ backgroundImage: "url('/images/services-city-bg.png')" }}
      >
        <div className="mission-banner__overlay" />
        <div className="container-narrow mission-banner__content">
          <span className="mission-banner__eyebrow">CAREERS</span>
          <h2>Join Our Team</h2>
          <p>
            Passionate about circular technology, IT engineering, or corporate sustainability?
            We&apos;re always keen to hear from talented people across Greater Manchester.
          </p>
          <Link to="/get-in-touch" className="mission-banner__btn">
            GET IN TOUCH
          </Link>
        </div>
      </section>

      <CustomerLogoCarousel />
      <TestimonialsCarousel />
      <TrustBanner showCta />
    </main>
  );
}
