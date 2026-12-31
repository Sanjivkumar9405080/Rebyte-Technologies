import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { CartPopover } from './components/shared/CartPopover';
import { HomePage } from './pages/HomePage';
import { RefurbishedPage } from './pages/RefurbishedPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { CharityWorkPage } from './pages/CharityWorkPage';
import { AccreditationsPage } from './pages/AccreditationsPage';
import { FaqsPage } from './pages/FaqsPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { NewsListPage } from './pages/NewsListPage';
import { NewsArticlePage } from './pages/NewsArticlePage';
import { ContactPage } from './pages/ContactPage';
import { BookRepairPage } from './pages/BookRepairPage';
import { PolicyPage } from './pages/PolicyPage';
import { ShopPage } from './pages/ShopPage';
import { ShopProductPage } from './pages/ShopProductPage';
import { ShopCartPage } from './pages/ShopCartPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { siteConfig } from './config/siteConfig';

const routeTitles = {
  '/': 'Sustainable IT Equipment & Managed Services',
  '/refurbished-it-equipment': 'Refurbished IT Equipment',
  '/about-us': 'About Us',
  '/the-team': 'Meet the Team',
  '/testimonials': 'Customer Testimonials',
  '/charity-work': 'Charity Work & Digital Inclusion',
  '/accreditations': 'Accreditations & Compliance',
  '/faqs': 'Frequently Asked Questions',
  '/sustainability-reporting': 'Sustainability & Carbon Reporting',
  '/services': 'Our Services',
  '/data-destruction': 'Certified Data Destruction',
  '/it-asset-disposal-itad': 'IT Asset Disposal (ITAD)',
  '/it-remarketing': 'IT Remarketing',
  '/asset-repairs': 'IT Repairs',
  '/data-centre-decommissioning': 'Data Centre Decommissioning',
  '/press': 'News & Articles',
  '/get-in-touch': 'Get in Touch',
  '/book-a-repair': 'Book a Repair',
  '/shop': 'Shop Refurbished IT Equipment',
  '/shop/cart': 'Your Shopping Cart',
  '/terms-and-conditions': 'Terms & Conditions',
  '/policies': 'Company Policies',
  '/data-processing-agreement': 'Data Processing Agreement',
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const label =
      routeTitles[pathname] ||
      (pathname.startsWith('/press/')
        ? 'Article'
        : pathname.startsWith('/shop/product/')
        ? 'Product Details'
        : pathname.startsWith('/terms-and-conditions/')
        ? 'Terms & Conditions'
        : pathname.startsWith('/policies/')
        ? 'Company Policy'
        : 'Page Not Found');
    document.title = `${label} | ${siteConfig.companyName}`;
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [quoteModal, setQuoteModal] = useState({
    open: false,
    service: 'Refurbished IT Equipment',
    message: '',
  });

  const openQuoteModal = (
    service = 'Refurbished IT Equipment',
    message = ''
  ) => {
    setQuoteModal({ open: true, service, message });
  };

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header onOpenEnquiry={() => openQuoteModal('Refurbished IT Equipment', '')} />

      <motion.div
        key={pathname}
        initial={{ opacity: 0.92, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
      >
      <Routes>
        {/* Main Homepage */}
        <Route path="/" element={<HomePage />} />

        {/* Preserved Refurbished IT Equipment Showcase */}
        <Route
          path="/refurbished-it-equipment"
          element={<RefurbishedPage onOpenQuote={openQuoteModal} />}
        />

        {/* About Section */}
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/the-team" element={<TeamPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/charity-work" element={<CharityWorkPage />} />
        <Route path="/accreditations" element={<AccreditationsPage />} />
        <Route path="/faqs" element={<FaqsPage />} />

        {/* Sustainability */}
        <Route
          path="/sustainability-reporting"
          element={<SustainabilityPage onOpenQuote={openQuoteModal} />}
        />

        {/* Services Hub & All Individual Service Pages */}
        <Route path="/services" element={<ServicesHubPage />} />
        <Route
          path="/data-destruction"
          element={<ServiceDetailPage route="/data-destruction" onOpenQuote={openQuoteModal} />}
        />
        <Route
          path="/it-asset-disposal-itad"
          element={<ServiceDetailPage route="/it-asset-disposal-itad" onOpenQuote={openQuoteModal} />}
        />
        <Route
          path="/it-remarketing"
          element={<ServiceDetailPage route="/it-remarketing" onOpenQuote={openQuoteModal} />}
        />
        <Route
          path="/asset-repairs"
          element={<ServiceDetailPage route="/asset-repairs" onOpenQuote={openQuoteModal} />}
        />
        <Route
          path="/data-centre-decommissioning"
          element={<ServiceDetailPage route="/data-centre-decommissioning" onOpenQuote={openQuoteModal} />}
        />

        {/* News / Press */}
        <Route path="/press" element={<NewsListPage />} />
        <Route path="/press/:slug" element={<NewsArticlePage />} />

        {/* Contact & Book a Repair */}
        <Route path="/get-in-touch" element={<ContactPage />} />
        <Route path="/book-a-repair" element={<BookRepairPage />} />

        {/* Local Storefront / Shop */}
        <Route path="/shop" element={<ShopPage />} />
        <Route
          path="/shop/product/:slug"
          element={<ShopProductPage onOpenQuote={openQuoteModal} />}
        />
        <Route
          path="/shop/cart"
          element={<ShopCartPage onOpenQuote={openQuoteModal} />}
        />

        {/* Footer Legal & Policy Pages */}
        <Route path="/terms-and-conditions" element={<PolicyPage route="/terms-and-conditions" />} />
        <Route path="/terms-and-conditions/sale-of-goods" element={<PolicyPage route="/terms-and-conditions/sale-of-goods" />} />
        <Route path="/terms-and-conditions/itad-services" element={<PolicyPage route="/terms-and-conditions/itad-services" />} />
        <Route path="/terms-and-conditions/it-repairs" element={<PolicyPage route="/terms-and-conditions/it-repairs" />} />
        <Route path="/policies" element={<PolicyPage route="/policies" />} />
        <Route path="/policies/privacy-policy" element={<PolicyPage route="/policies/privacy-policy" />} />
        <Route path="/policies/data-protection-policy" element={<PolicyPage route="/policies/data-protection-policy" />} />
        <Route path="/policies/corporate-social-responsibility" element={<PolicyPage route="/policies/corporate-social-responsibility" />} />
        <Route path="/policies/anti-bribery-corruption" element={<PolicyPage route="/policies/anti-bribery-corruption" />} />
        <Route path="/data-processing-agreement" element={<PolicyPage route="/data-processing-agreement" />} />

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </motion.div>

      <Footer />
      <CartPopover />

      <QuoteModal
        isOpen={quoteModal.open}
        onClose={() => setQuoteModal((prev) => ({ ...prev, open: false }))}
        initialService={quoteModal.service}
        initialMessage={quoteModal.message}
      />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
