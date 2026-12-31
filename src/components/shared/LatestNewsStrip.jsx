import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { newsArticlesFull } from '../../data/extraData';

export function LatestNewsStrip({
  eyebrow = 'PRESS & NEWS',
  heading = 'Latest News',
  subtitle = 'Stay up to date with our latest news, success stories, and industry insights. Explore how we’re shaping the future of sustainable IT in our blog.',
  limit = 3,
}) {
  const articles = newsArticlesFull.slice(0, limit);

  return (
    <section className="latest-news" aria-labelledby="news-strip-heading">
      <div className="container">
        <motion.div
          className="latest-news__header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
        >
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 id="news-strip-heading" className="latest-news__title" style={{ marginTop: 6 }}>
            {heading}
          </h2>
          <p className="latest-news__subtitle">{subtitle}</p>
        </motion.div>

        <div className="news-grid">
          {articles.map((article, idx) => (
            <motion.article
              key={article.slug}
              className="news-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <Link to={`/press/${article.slug}`} className="news-card__thumb-btn">
                <div className="news-card__thumb">
                  <img src={article.image} alt={article.title} className="news-card__img" />
                </div>
              </Link>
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
