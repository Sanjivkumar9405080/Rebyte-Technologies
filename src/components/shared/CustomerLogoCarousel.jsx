import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { customerLogos } from '../../data/extraData';
import { siteConfig } from '../../config/siteConfig';

export function CustomerLogoCarousel() {
  const [offset, setOffset] = useState(0);
  const [perView, setPerView] = useState(4);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(2);
      else if (window.innerWidth < 1024) setPerView(3);
      else setPerView(4);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setOffset((prev) => (prev + 1) % customerLogos.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const visible = Array.from({ length: perView }, (_, idx) => {
    return customerLogos[(offset + idx) % customerLogos.length];
  });

  return (
    <section
      className="customer-logos"
      aria-label="Our customers"
      style={{ backgroundImage: "url('/images/services-city-bg.png')" }}
    >
      <div className="customer-logos__overlay" aria-hidden="true" />
      <div className="customer-logos__accent-bar" aria-hidden="true" />
      <div className="container customer-logos__content">
        <h2 className="customer-logos__title">
          Join our <strong>{siteConfig.stats.customersServed} happy</strong> customers
        </h2>

        <div className="customer-logos__rail">
          <button
            type="button"
            className="logo-nav-btn"
            aria-label="Previous customers"
            onClick={() =>
              setOffset((prev) => (prev - 1 + customerLogos.length) % customerLogos.length)
            }
          >
            <ChevronLeft size={18} />
          </button>

          <div
            className="customer-logos__grid"
            style={{ gridTemplateColumns: `repeat(${perView}, minmax(0, 1fr))` }}
          >
            {visible.map((logo, idx) => (
              <div key={`${logo.name}-${idx}`} className="customer-logo-item">
                <span className="customer-logo-item__mark" aria-hidden="true">
                  {logo.mark}
                </span>
                <span className="customer-logo-item__text">
                  <strong>{logo.name}</strong>
                  {logo.sub && <small>{logo.sub}</small>}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="logo-nav-btn"
            aria-label="Next customers"
            onClick={() => setOffset((prev) => (prev + 1) % customerLogos.length)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
