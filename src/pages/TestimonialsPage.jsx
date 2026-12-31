import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../data/siteData';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { CustomerLogoCarousel } from '../components/shared/CustomerLogoCarousel';
import { LatestNewsStrip } from '../components/shared/LatestNewsStrip';
import { TrustBanner } from '../components/shared/TrustBanner';

export function TestimonialsPage() {
  return (
    <main>
      <PageHero
        title="Testimonials"
        subtitle="Trusted feedback from our valued business, education, and public-sector customers"
        backgroundImage="/images/services-city-bg.png"
      />

      <TestimonialsCarousel />

      <section className="light-grid-section">
        <div className="container">
          <div className="section-heading section-heading--center" style={{ marginBottom: 38 }}>
            <span className="eyebrow">ALL REVIEWS</span>
            <h2 className="reliable-tech__title">
              <strong>Rated {siteConfig.reviews.score}/5</strong> Across Verified Clients
            </h2>
          </div>

          <div className="reviews-full-grid">
            {testimonials.map((review) => (
              <article key={review.id} className="review-card review-card--bordered">
                <div className="review-card__top">
                  <div className="review-card__author">
                    <div
                      className="review-card__avatar"
                      style={{ backgroundColor: review.avatarBg }}
                    >
                      {review.initials}
                    </div>
                    <div>
                      <h3 className="review-card__name">{review.name}</h3>
                      <span className="review-card__time">{review.timeAgo}</span>
                    </div>
                  </div>
                </div>
                <div className="review-card__stars" style={{ marginBottom: 10 }}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#F5B400" stroke="#F5B400" />
                  ))}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: '#1f2937' }}>
                  {review.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CustomerLogoCarousel />
      <LatestNewsStrip />
      <TrustBanner showCta />
    </main>
  );
}
