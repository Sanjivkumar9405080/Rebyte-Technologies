import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqGroups } from '../data/extraData';
import { PageHero } from '../components/shared/PageHero';

export function FaqsPage() {
  const [openMap, setOpenMap] = useState({ '0-0': true, '1-0': true });

  const toggle = (key) => {
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main>
      <PageHero
        title="FAQs"
        subtitle="Frequently Asked Questions"
        backgroundImage="/images/hero-bg.png"
      />

      <section className="light-grid-section circuit-bg">
        <div className="container">
          <div className="faq-two-col">
            {faqGroups.map((group, gIdx) => (
              <div key={group.title} className="faq-column">
                <span className="eyebrow" style={{ marginBottom: 8 }}>
                  CATEGORY {gIdx + 1}
                </span>
                <h2 className="faq-column__title">{group.title}</h2>
                <div className="faq-list">
                  {group.items.map((item, idx) => {
                    const key = `${gIdx}-${idx}`;
                    const open = !!openMap[key];
                    return (
                      <div key={item.q} className="faq-item">
                        <button
                          type="button"
                          className="faq-trigger"
                          aria-expanded={open}
                          onClick={() => toggle(key)}
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            size={18}
                            className={`desktop-nav__caret ${open ? 'is-rotated' : ''}`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              style={{ overflow: 'hidden' }}
                            >
                              <p className="faq-answer">{item.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="subpage-cta-box" style={{ maxWidth: 820, margin: '40px auto 0' }}>
            <h3>Still have a question?</h3>
            <p>Our UK team responds quickly to hardware, ITAD, repair, and ESG reporting enquiries.</p>
            <Link to="/get-in-touch" className="navy-cta-btn">
              CONTACT OUR TEAM
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
