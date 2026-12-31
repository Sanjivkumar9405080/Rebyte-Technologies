import React from 'react';
import { motion } from 'framer-motion';
import { newsArticles } from '../data/siteData';

export function LatestNews({ onSelectArticle }) {
  return (
    <section
      id="latest-news"
      className="latest-news"
      aria-labelledby="latest-news-heading"
    >
      <div className="container">
        <motion.div
          className="latest-news__header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <h2 id="latest-news-heading" className="latest-news__title">
            Latest News
          </h2>
          <p className="latest-news__subtitle">
            Stay up to date with our latest news, success stories, and industry insights.
            Explore how we&apos;re shaping the future of sustainable IT in our blog.
          </p>
        </motion.div>

        <div className="news-grid">
          {newsArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              className="news-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <button
                type="button"
                className="news-card__thumb-btn"
                onClick={() => onSelectArticle(article)}
                aria-label={`Read article: ${article.title}`}
              >
                <div className="news-card__thumb">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="news-card__img"
                  />
                </div>
              </button>

              <h3 className="news-card__title">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="news-card__title-btn"
                >
                  {article.title}
                </button>
              </h3>

              <p className="news-card__meta">
                {article.author} / {article.date} / {article.time}
              </p>

              <p className="news-card__excerpt">{article.excerpt}</p>

              <button
                type="button"
                className="news-card__readmore"
                onClick={() => onSelectArticle(article)}
              >
                Read More »
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
