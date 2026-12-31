import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/shared/PageHero';

export function NotFoundPage() {
  return (
    <main>
      <PageHero
        eyebrow="404 ERROR"
        title="Page Not Found"
        subtitle="The page you were looking for could not be found."
        backgroundImage="/images/hero-bg.png"
      />
      <section className="subpage-body circuit-bg">
        <div className="container-narrow" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <h2 style={{ fontSize: 28, color: '#0a3042', marginBottom: 14 }}>
            Let&apos;s get you back on track
          </h2>
          <p style={{ marginBottom: 26, color: '#4b5563' }}>
            Explore our sustainable IT services, refurbished equipment catalogue, or contact our team directly.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/" className="navy-cta-btn">Go Home</Link>
            <Link to="/shop" className="glass-light-btn">Browse Shop</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
