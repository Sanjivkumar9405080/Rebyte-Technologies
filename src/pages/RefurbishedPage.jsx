import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroBanner } from '../components/HeroBanner';
import { ReliableTech } from '../components/ReliableTech';
import { ServicesBenefits } from '../components/ServicesBenefits';
import { WhatWeProvide } from '../components/WhatWeProvide';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { CarbonSaving } from '../components/CarbonSaving';
import { ReadyToDeploy } from '../components/ReadyToDeploy';
import { LatestNews } from '../components/LatestNews';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { EnquirySection } from '../components/EnquirySection';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { ArticleModal } from '../components/ArticleModal';

/**
 * Preserves the complete pixel-verified Refurbished IT Equipment page at
 * /refurbished-it-equipment with all 10 sections and interactive modals intact.
 */
export function RefurbishedPage({ onOpenQuote }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [inlinePrefill, setInlinePrefill] = useState({
    service: 'Refurbished IT Equipment',
    message: '',
  });

  const handleProductEnquiry = (service, message) => {
    setSelectedCategory(null);
    onOpenQuote(service, message);
  };

  const scrollToEnquiry = (service, message) => {
    setInlinePrefill({
      service: service || 'Refurbished IT Equipment',
      message: message || '',
    });
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <HeroBanner />
      <ReliableTech onSelectCategory={setSelectedCategory} />
      <ServicesBenefits />
      <WhatWeProvide />
      <WhyChooseUs onViewAccreditations={() => navigate('/accreditations')} />
      <CarbonSaving
        onGetInTouch={() =>
          scrollToEnquiry(
            'Sustainability Reporting',
            'Please email me a free carbon-saving calculation for my IT equipment quote.'
          )
        }
      />
      <ReadyToDeploy
        onOpenQuote={() => onOpenQuote('Refurbished IT Equipment', '')}
      />
      <LatestNews onSelectArticle={setSelectedArticle} />
      <TestimonialsCarousel />
      <EnquirySection
        prefillService={inlinePrefill.service}
        prefillMessage={inlinePrefill.message}
      />

      <ProductDetailModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
        onEnquire={handleProductEnquiry}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onEnquire={onOpenQuote}
      />
    </main>
  );
}
