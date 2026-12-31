import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useCart } from '../context/CartContext';

const menuItems = [
  {
    id: 'about',
    label: 'About',
    to: '/about-us',
    children: [
      { label: 'About Us', to: '/about-us' },
      { label: 'Team', to: '/the-team' },
      { label: 'Testimonials', to: '/testimonials' },
      { label: 'Charity Work', to: '/charity-work' },
      { label: 'Accreditations', to: '/accreditations' },
      { label: 'FAQs', to: '/faqs' },
    ],
  },
  {
    id: 'sustainability',
    label: 'Sustainability',
    to: '/sustainability-reporting',
  },
  {
    id: 'services',
    label: 'Services',
    to: '/services',
    children: [
      { label: 'All Services', to: '/services' },
      { label: 'Data Destruction', to: '/data-destruction' },
      { label: 'IT Asset Disposal (ITAD)', to: '/it-asset-disposal-itad' },
      { label: 'IT Remarketing', to: '/it-remarketing' },
      { label: 'Refurbished IT Equipment', to: '/refurbished-it-equipment' },
      { label: 'IT Repairs', to: '/asset-repairs' },
      { label: 'Data Centre Decommissioning', to: '/data-centre-decommissioning' },
    ],
  },
  {
    id: 'news',
    label: 'News',
    to: '/press',
  },
];

export function Header({ onOpenEnquiry }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  const isActiveGroup = (item) => {
    if (pathname === item.to) return true;
    if (item.children) {
      return item.children.some((c) => pathname === c.to || pathname.startsWith(`${c.to}/`));
    }
    return pathname.startsWith(`${item.to}/`);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? 'site-header--stuck' : ''}`}
      role="banner"
    >
      <div className="site-header__inner">
        <div className="site-header__left">
          <div className="site-header__logo-wrap">
            <BrandLogo compact={scrolled} onClick={() => navigate('/')} />
          </div>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <ul className="desktop-nav__list">
              {menuItems.map((item, idx) => {
                const active = isActiveGroup(item);
                const open = openDropdown === item.id;
                const hasDrop = !!item.children;

                return (
                  <li
                    key={item.id}
                    className={`desktop-nav__item ${idx > 0 ? 'desktop-nav__item--divided' : ''}`}
                    onMouseEnter={() => hasDrop && setOpenDropdown(item.id)}
                    onMouseLeave={() => hasDrop && setOpenDropdown(null)}
                  >
                    {hasDrop ? (
                      <>
                        <Link
                          to={item.to}
                          className={`desktop-nav__link ${active || open ? 'is-active' : ''}`}
                          onClick={() => setOpenDropdown(null)}
                        >
                          <span>{item.label}</span>
                        </Link>
                        <button
                          type="button"
                          className={`desktop-nav__caret-btn ${active || open ? 'is-active' : ''}`}
                          aria-label={`Toggle ${item.label} menu`}
                          aria-expanded={open}
                          onClick={() => setOpenDropdown(open ? null : item.id)}
                        >
                          <ChevronDown
                            size={14}
                            className={`desktop-nav__caret ${open ? 'is-rotated' : ''}`}
                          />
                        </button>

                        <AnimatePresence>
                          {open && (
                            <motion.ul
                              className="nav-dropdown"
                              role="menu"
                              initial={{ opacity: 0, y: 8, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.98 }}
                              transition={{ duration: 0.16, ease: 'easeOut' }}
                            >
                              {item.children.map((child) => (
                                <li key={child.to} role="none">
                                  <Link
                                    to={child.to}
                                    role="menuitem"
                                    className={`nav-dropdown__link ${pathname === child.to ? 'is-active' : ''}`}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.to}
                        className={`desktop-nav__link ${active ? 'is-active' : ''}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={28} strokeWidth={2.2} /> : <Menu size={28} strokeWidth={2.2} />}
          </button>
        </div>

        <div className="site-header__actions">
          <Link to="/shop" className="header-cta-btn header-cta-btn--shop">
            SHOP
          </Link>
          <button
            type="button"
            className="header-cta-btn header-cta-btn--enquire"
            onClick={() => (onOpenEnquiry ? onOpenEnquiry() : navigate('/get-in-touch'))}
          >
            Enquire Now
          </button>
          <Link
            to="/shop/cart"
            className="header-cart-btn"
            aria-label={`Shopping cart with ${itemCount} items`}
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && <span className="header-cart-badge">{itemCount}</span>}
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mobile-drawer__panel">
              {menuItems.map((item) => {
                if (item.children) {
                  const expanded = mobileExpanded === item.id;
                  return (
                    <div key={item.id} className="mobile-drawer__group">
                      <button
                        type="button"
                        className={`mobile-drawer__link ${expanded ? 'is-expanded' : ''}`}
                        aria-expanded={expanded}
                        onClick={() => setMobileExpanded(expanded ? null : item.id)}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={16}
                          className={`desktop-nav__caret ${expanded ? 'is-rotated' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {expanded && (
                          <motion.div
                            className="mobile-drawer__submenu"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.to}
                                to={child.to}
                                className={`mobile-drawer__sublink ${pathname === child.to ? 'is-active' : ''}`}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`mobile-drawer__link ${pathname === item.to ? 'is-expanded' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link to="/get-in-touch" className="mobile-drawer__link">
                Get In Touch
              </Link>
              <Link to="/book-a-repair" className="mobile-drawer__link">
                Book a Repair
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
