import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { newsArticlesFull } from '../data/extraData';
import { siteConfig } from '../config/siteConfig';
import { PageHero } from '../components/shared/PageHero';

const PER_PAGE = 6;
const categories = ['All', ...Array.from(new Set(newsArticlesFull.map((a) => a.category)))];

export function NewsListPage() {
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);

  const filtered =
    category === 'All'
      ? newsArticlesFull
      : newsArticlesFull.filter((a) => a.category === category);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleCategory = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <main>
      <PageHero
        title="News & Articles"
        subtitle={`The latest news, sustainability milestones, and insights from ${siteConfig.companyName}`}
        backgroundImage="/images/services-city-bg.png"
      />

      <section className="latest-news circuit-bg" style={{ paddingTop: 64, paddingBottom: 80 }}>
        <div className="container">
          <div className="latest-news__header" style={{ marginBottom: 30 }}>
            <span className="eyebrow">PRESS &amp; NEWS</span>
            <h2 className="latest-news__title" style={{ marginTop: 6 }}>
              Latest News
            </h2>
            <p className="latest-news__subtitle">
              Stay up to date with our latest stories, compliance advice, and circular IT
              innovations.
            </p>
          </div>

          <div className="news-filter-bar" role="tablist" aria-label="Filter articles by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`shop-filter-btn ${category === cat ? 'is-active' : ''}`}
                onClick={() => handleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="news-grid">
            {pageItems.map((article, idx) => (
              <motion.article
                key={article.slug}
                className="news-card news-card--surface"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <Link to={`/press/${article.slug}`} className="news-card__thumb-btn">
                  <div className="news-card__thumb">
                    <img src={article.image} alt={article.title} className="news-card__img" />
                  </div>
                </Link>
                <div className="news-card__inner">
                  <span className="news-cat-pill">{article.category}</span>
                  <h3 className="news-card__title">
                    <Link to={`/press/${article.slug}`} className="news-card__title-btn">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="news-card__meta">
                    {article.author} / {article.date} / {article.time}
                  </p>
                  <p className="news-card__excerpt">{article.excerpt}</p>
                  <Link to={`/press/${article.slug}`} className="news-card__readmore">
                    Read More »
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="pagination" aria-label="News pagination">
              <button
                type="button"
                className="page-btn"
                disabled={safePage === 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <ChevronLeft size={16} /> Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`page-num-btn ${safePage === num ? 'is-active' : ''}`}
                  aria-current={safePage === num ? 'page' : undefined}
                  onClick={() => {
                    setPage(num);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                className="page-btn"
                disabled={safePage === totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Next <ChevronRight size={16} />
              </button>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
