import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Laptop, School } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';
import { TrustBanner } from '../components/shared/TrustBanner';

export function CharityWorkPage() {
  return (
    <main>
      <PageHero
        title="Giving Back"
        subtitle="Partner with us to give retired IT assets a second life, supporting communities and promoting sustainability. Together, we can make a lasting impact."
        backgroundImage="/images/news-gdsa.png"
      />

      <section className="what-we-provide circuit-bg">
        <div className="container">
          <div className="what-we-provide__grid">
            <div className="what-we-provide__copy">
              <span className="eyebrow">COMMUNITY IMPACT</span>
              <h2 className="what-we-provide__lead" style={{ fontSize: 30 }}>
                Let&apos;s Make a Difference Together!
              </h2>
              <p>
                Not every retired corporate device should simply be recycled for scrap value.
                With client permission, {siteConfig.companyName} securely sanitises, repairs,
                and redirects eligible laptops and monitors into schools, youth hubs, and
                international education charities.
              </p>
              <p>
                Every donated asset receives certified GDPR erasure beforehand so businesses
                create life-changing digital inclusion with zero security exposure.
              </p>
              <Link to="/get-in-touch" className="home-intro__btn">
                Donate Retired IT
              </Link>
            </div>
            <div className="what-we-provide__photo-wrap" style={{ borderRadius: 14 }}>
              <img
                src="/images/news-circular.png"
                alt="Refurbished laptops prepared for charity donation"
                className="what-we-provide__photo"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-why"
        style={{ backgroundImage: "url('/images/cta-office-bg.png')" }}
      >
        <div className="home-why__overlay" />
        <div className="container home-why__content">
          <span className="why-choose-us__eyebrow">FEATURED INITIATIVES</span>
          <h2 className="home-why__title">
            Turning Retired Hardware Into <strong>Real Opportunity</strong>
          </h2>

          <div className="charity-stats-row">
            <div className="charity-stat">
              <Laptop size={28} />
              <strong>{siteConfig.stats.globalSuitesDonated}</strong>
              <span>Computers &amp; monitors shipped to equip 3 full IT suites</span>
            </div>
            <div className="charity-stat">
              <School size={28} />
              <strong>{siteConfig.stats.communityDonated}</strong>
              <span>Devices redirected to UK schools, trusts &amp; charities</span>
            </div>
            <div className="charity-stat">
              <HeartHandshake size={28} />
              <strong>100%</strong>
              <span>Certified data-wiped &amp; ready to learn straight out the box</span>
            </div>
          </div>
          {siteConfig.demoNotice?.enabled && siteConfig.stats.isSampleData && (
            <p className="demo-disclaimer-line demo-disclaimer-line--light" style={{ marginBottom: 20 }}>
              {siteConfig.demoNotice.statsDisclaimer}
            </p>
          )}

          <div className="charity-story-grid">
            <article className="home-why-card charity-story-card">
              <div>
                <h3><strong>Global Education</strong> Support</h3>
                <p>
                  Partnering with education charities in West Africa, our team reconditioned
                  and shipped over 60 enterprise desktops and monitors to equip three dedicated
                  school IT suites supporting hundreds of students every week.
                </p>
              </div>
            </article>
            <article className="home-why-card charity-story-card">
              <div>
                <h3><strong>Local Community</strong> Foundations</h3>
                <p>
                  Across Greater Manchester we sponsor grassroots youth initiatives and
                  regional family charities — donating refurbished devices for jobseekers,
                  homework clubs, and volunteer training programmes.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <LatestNewsStrip />
      <TrustBanner showCta />
    </main>
  );
}
