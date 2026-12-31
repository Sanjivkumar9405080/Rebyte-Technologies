import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

function GoogleGIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.45c-.28 1.5-1.12 2.77-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.83Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.37-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l3.99-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.6 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l3.99 3.1c.95-2.85 3.6-4.94 6.73-4.94Z"
      />
    </svg>
  );
}

export function TestimonialsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [expandedIds, setExpandedIds] = useState({});

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const testimonials = siteConfig.testimonials;
  const total = testimonials.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleReviews = Array.from({ length: visibleCount }, (_, offset) => {
    const item = testimonials[(startIndex + offset) % total];
    return { ...item, slotKey: `${item.id}-${offset}` };
  });

  return (
    <section
      id="testimonials"
      className="testimonials circuit-bg"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="testimonials__header">
          <h2 id="testimonials-heading" className="testimonials__eyebrow">
            TESTIMONIALS
          </h2>
        </div>

        <div className="testimonials__carousel-wrap">
          <button
            type="button"
            className="carousel-arrow carousel-arrow--prev"
            onClick={handlePrev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          <div
            className="testimonials__track"
            style={{ gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))` }}
          >
            {visibleReviews.map((review) => {
              const isExpanded = !!expandedIds[review.id];
              const isLong = review.text.length > 165;
              return (
                <article key={review.slotKey} className="review-card">
                  <div className="review-card__top">
                    <div className="review-card__author">
                      <div
                        className="review-card__avatar"
                        style={{ backgroundColor: review.avatarBg }}
                        aria-hidden="true"
                      >
                        {review.initials}
                      </div>
                      <div>
                        <h3 className="review-card__name">{review.name}</h3>
                        <span className="review-card__time">{review.timeAgo}</span>
                      </div>
                    </div>
                    <GoogleGIcon />
                  </div>

                  <div className="review-card__rating" aria-label={`${review.rating} out of 5 stars`}>
                    <div className="review-card__stars">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={15}
                          fill="#F5B400"
                          stroke="#F5B400"
                        />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="review-card__verified" title="Verified review">
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" fill="#1877F2" />
                          <path
                            d="M8.5 12.2l2.3 2.3 4.8-5"
                            stroke="#fff"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                          />
                        </svg>
                      </span>
                    )}
                  </div>

                  <p className={`review-card__text ${isExpanded ? 'is-expanded' : ''}`}>
                    {review.text}
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      className="review-card__more"
                      onClick={() => toggleExpand(review.id)}
                    >
                      {isExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="carousel-arrow carousel-arrow--next"
            onClick={handleNext}
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="testimonials__summary">
          <p className="testimonials__score">
            <strong>{siteConfig.reviews.platform}</strong> Rating score:{' '}
            <strong>{siteConfig.reviews.score}</strong> out of 5, based on{' '}
            <strong>{siteConfig.reviews.totalCount} reviews</strong>
          </p>
          <p className="testimonials__verifier">
            <CheckCircle2 size={15} fill="#8a9196" stroke="#ffffff" />
            <span>{siteConfig.reviews.verifier}</span>
          </p>
          {siteConfig.demoNotice?.enabled && siteConfig.reviews.isSampleData && (
            <p className="demo-disclaimer-line">
              {siteConfig.demoNotice.testimonialsDisclaimer}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
