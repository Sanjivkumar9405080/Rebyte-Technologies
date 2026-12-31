import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  Printer,
  Share2,
  User,
} from 'lucide-react';
import { newsArticlesFull } from '../data/extraData';
import { PageHero } from '../components/shared/PageHero';
import { siteConfig } from '../config/siteConfig';

export function NewsArticlePage() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const article = newsArticlesFull.find((a) => a.slug === slug) || newsArticlesFull[0];
  const latestPosts = newsArticlesFull.filter((a) => a.slug !== article.slug).slice(0, 5);
  const related = newsArticlesFull
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, 3);
  const relatedList = related.length > 0 ? related : latestPosts.slice(0, 3);

  const handleCopyLink = () => {
    try {
      navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <main>
      <PageHero
        eyebrow={article.category.toUpperCase()}
        title={article.title}
        subtitle={`${article.author} · ${article.date} at ${article.time}`}
        backgroundImage={article.image}
      />

      <section className="article-detail-section circuit-bg">
        <div className="container">
          <Link to="/press" className="back-link-btn">
            <ArrowLeft size={16} /> Back to News &amp; Articles
          </Link>

          <div className="article-layout">
            <article className="article-main-card">
              <div className="article-main-card__img-wrap">
                <img src={article.image} alt={article.title} />
              </div>

              <div className="article-main-card__meta">
                <span>
                  <User size={15} /> {article.author}
                </span>
                <span>
                  <Calendar size={15} /> {article.date} / {article.time}
                </span>
                <span className="news-cat-pill">{article.category}</span>
              </div>

              <div className="article-main-card__body">
                {article.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {article.bullets && (
                  <ul className="service-check-list" style={{ marginTop: 10 }}>
                    {article.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="article-share-row">
                <strong>Share this article:</strong>
                <div className="article-share-btns">
                  <button type="button" className="share-pill-btn" onClick={handleCopyLink}>
                    {copied ? <Check size={14} /> : <Share2 size={14} />}
                    {copied ? 'Link Copied' : 'Copy Link'}
                  </button>
                  <button
                    type="button"
                    className="share-pill-btn"
                    onClick={() => window.print()}
                  >
                    <Printer size={14} /> Print
                  </button>
                </div>
              </div>

              <div className="author-box">
                <div className="author-box__avatar">
                  {article.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <h4>{article.author}</h4>
                  <p>
                    Contributor at {siteConfig.companyName}, sharing practical guidance on
                    sustainable IT lifecycle management, compliance, and circular procurement.
                  </p>
                </div>
              </div>
            </article>

            <aside className="article-sidebar" aria-label="Latest Posts">
              <div className="sidebar-card">
                <h3>Latest Posts</h3>
                <ul className="sidebar-post-list">
                  {latestPosts.map((post) => (
                    <li key={post.slug}>
                      <Link to={`/press/${post.slug}`} className="sidebar-post-item">
                        <img src={post.image} alt={post.title} />
                        <div>
                          <strong>{post.title}</strong>
                          <span>{post.date}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-cta">
                <h4>Need Sustainable IT Advice?</h4>
                <p>Ask our team for a free carbon-saving calculation or collection quote.</p>
                <Link to="/get-in-touch" className="navy-cta-btn" style={{ width: '100%' }}>
                  Get In Touch
                </Link>
              </div>
            </aside>
          </div>

          {/* Related Articles */}
          <div style={{ marginTop: 64 }}>
            <span className="eyebrow">KEEP READING</span>
            <h2 className="reliable-tech__title" style={{ marginBottom: 28, marginTop: 4 }}>
              <strong>Related</strong> Articles
            </h2>
            <div className="news-grid">
              {relatedList.map((item) => (
                <article key={item.slug} className="news-card news-card--surface">
                  <Link to={`/press/${item.slug}`} className="news-card__thumb-btn">
                    <div className="news-card__thumb">
                      <img src={item.image} alt={item.title} className="news-card__img" />
                    </div>
                  </Link>
                  <div className="news-card__inner">
                    <h3 className="news-card__title">
                      <Link to={`/press/${item.slug}`} className="news-card__title-btn">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="news-card__meta">
                      {item.author} / {item.date}
                    </p>
                    <Link to={`/press/${item.slug}`} className="news-card__readmore">
                      Read More »
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
