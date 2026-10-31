/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WpcAssemblySection } from './components/WpcAssemblySection';
import { CategoryHighlights } from './components/CategoryHighlights';
import { ProductCatalogue } from './components/ProductCatalogue';
import { ProductDetailModal } from './components/ProductDetailModal';
import { InspirationGallery } from './components/InspirationGallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutUs } from './components/AboutUs';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GeneralEnquiryModal } from './components/GeneralEnquiryModal';
import { PRODUCTS, ProductItem } from './data/products';
import { BUSINESS_CONFIG } from './data/businessConfig';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [activeDetailProduct, setActiveDetailProduct] = useState<ProductItem | null>(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryPrefillItem, setEnquiryPrefillItem] = useState<string | undefined>(undefined);

  // Intersection observer to track current active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'assembly-view', 'categories', 'catalogue', 'applications', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId === 'categories' ? 'catalogue' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategoryFromAnywhere = (categoryId: string | null) => {
    setSelectedCategoryId(categoryId);
    const catalogueEl = document.getElementById('catalogue');
    if (catalogueEl) {
      catalogueEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProductById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) {
      setActiveDetailProduct(found);
    }
  };

  const handleOpenGeneralEnquiry = (productName?: string) => {
    setEnquiryPrefillItem(productName);
    setIsEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      {/* Schema.org Structured Data for Local Business & Interior Materials Store */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HomeGoodsStore',
            name: BUSINESS_CONFIG.brandName,
            legalName: BUSINESS_CONFIG.legalName,
            description:
              'Supplier of WPC boards, doors, PVC wall panels, charcoal louvers, PVC marble sheets, and SPC flooring in Kudlur, Kushalnagar, Kodagu, Karnataka.',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Opp. Unique Academy School, Kudlur',
              addressLocality: BUSINESS_CONFIG.town,
              addressRegion: 'Karnataka',
              postalCode: BUSINESS_CONFIG.pincode,
              addressCountry: 'IN',
            },
            telephone: BUSINESS_CONFIG.primaryPhone,
            priceRange: '₹₹',
            areaServed: ['Kushalnagar', 'Kudlur', 'Madikeri', 'Somwarpet', 'Kodagu', 'Coorg', 'Karnataka'],
          }),
        }}
      />

      {/* Sticky Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenEnquiryModal={() => handleOpenGeneralEnquiry()}
      />

      <main className="flex-grow">
        {/* Hero Section with Fluid Organic Waves & Reference Styling */}
        <div id="home">
          <HeroSection
            onExploreCatalogue={() => handleNavigate('catalogue')}
            onOpenEnquiryModal={() => handleOpenGeneralEnquiry()}
            onSelectProductById={handleSelectProductById}
          />
        </div>

        {/* 3D Interactive WPC Deck & Wall Panel Exploded Assembly Studio (Inline) */}
        <WpcAssemblySection onOpenEnquiryModal={handleOpenGeneralEnquiry} />

        {/* 14 Product Categories Highlighting */}
        <CategoryHighlights onSelectCategory={handleSelectCategoryFromAnywhere} />

        {/* Interactive Materials Catalogue with Search & Category Filtering */}
        <ProductCatalogue
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
          onOpenProductDetail={(prod) => setActiveDetailProduct(prod)}
          onOpenEnquiryModal={() => handleOpenGeneralEnquiry()}
        />

        {/* Realised Interior Spaces / Applications Gallery with Lightbox */}
        <InspirationGallery />

        {/* Why Choose Kshiti (Climate resilience & customer service pillars) */}
        <WhyChooseUs />

        {/* About Kshiti Enterprises */}
        <AboutUs />

        {/* Showroom Address & Interactive Material Enquiry Form */}
        <ContactSection
          prefilledProduct={enquiryPrefillItem}
          onClearPrefilledProduct={() => setEnquiryPrefillItem(undefined)}
        />

        {/* Practical FAQs on WPC, PVC & Installations */}
        <FaqSection />
      </main>

      {/* Quiet, Comprehensive Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategoryFromAnywhere}
      />

      {/* Floating WhatsApp Action and Mobile Call Bar */}
      <FloatingActions onOpenEnquiryModal={() => handleOpenGeneralEnquiry()} />

      {/* Full Product Detail Modal */}
      <ProductDetailModal
        product={activeDetailProduct}
        onClose={() => setActiveDetailProduct(null)}
        onOpenEnquiryModal={(name) => handleOpenGeneralEnquiry(name)}
      />

      {/* General Lead Generation & Enquiry Modal */}
      <GeneralEnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        initialProduct={enquiryPrefillItem}
      />
    </div>
  );
}
