/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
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
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { CookiePreferencesModal } from './components/CookiePreferencesModal';
import {
  CookieConsentProvider,
  useCookieConsent,
} from './context/CookieConsentContext';
import { PRODUCTS, ProductItem } from './data/products';
import { BUSINESS_CONFIG } from './data/businessConfig';

const PRIVACY_HASH = '#privacy-policy';
const DEFAULT_TITLE = 'Kshiti Enterprises | WPC, PVC & Architectural Interior Materials';

function AppShell() {
  const { openPreferences } = useCookieConsent();
  const [activeSection, setActiveSection] = useState('home');
  const [isPrivacyPolicyOpen, setIsPrivacyPolicyOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === PRIVACY_HASH
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [activeDetailProduct, setActiveDetailProduct] = useState<ProductItem | null>(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryPrefillItem, setEnquiryPrefillItem] = useState<string | undefined>(undefined);

  // Sync dedicated Privacy Policy view with browser hash history
  useEffect(() => {
    const syncFromHash = () => {
      const open = window.location.hash === PRIVACY_HASH;
      setIsPrivacyPolicyOpen(open);
      document.title = open
        ? `Privacy Policy | ${BUSINESS_CONFIG.brandName}`
        : DEFAULT_TITLE;
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Intersection observer to track current active section on scroll
  useEffect(() => {
    if (isPrivacyPolicyOpen) return;

    const handleScroll = () => {
      const sections = ['home', 'catalogue', 'categories', 'applications', 'about', 'contact'];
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
  }, [isPrivacyPolicyOpen]);

  const handleOpenPrivacyPolicy = useCallback(() => {
    if (window.location.hash !== PRIVACY_HASH) {
      window.location.hash = PRIVACY_HASH;
    } else {
      setIsPrivacyPolicyOpen(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClosePrivacyPolicy = useCallback(() => {
    if (window.location.hash === PRIVACY_HASH) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setIsPrivacyPolicyOpen(false);
    document.title = DEFAULT_TITLE;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);

    if (isPrivacyPolicyOpen) {
      if (window.location.hash === PRIVACY_HASH) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      setIsPrivacyPolicyOpen(false);
      document.title = DEFAULT_TITLE;

      window.setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategoryFromAnywhere = (categoryId: string | null) => {
    setSelectedCategoryId(categoryId);

    if (isPrivacyPolicyOpen) {
      if (window.location.hash === PRIVACY_HASH) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      setIsPrivacyPolicyOpen(false);
      document.title = DEFAULT_TITLE;
      window.setTimeout(() => {
        document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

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
    <div className="min-h-screen bg-concrete-50 text-char-800 flex flex-col font-sans">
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
            contactPoint: [
              {
                '@type': 'ContactPoint',
                telephone: BUSINESS_CONFIG.primaryPhone,
                contactType: 'sales',
              },
              {
                '@type': 'ContactPoint',
                telephone: BUSINESS_CONFIG.secondaryPhone,
                contactType: 'sales',
              },
            ],
            priceRange: '₹₹',
            areaServed: ['Kushalnagar', 'Kudlur', 'Madikeri', 'Somwarpet', 'Kodagu', 'Coorg', 'Karnataka'],
          }),
        }}
      />

      {/* Sticky Navigation Bar */}
      <Navbar
        activeSection={isPrivacyPolicyOpen ? '' : activeSection}
        onNavigate={handleNavigate}
        onOpenEnquiryModal={() => handleOpenGeneralEnquiry()}
        forceSolidBg={isPrivacyPolicyOpen}
      />

      <main className="flex-grow">
        {isPrivacyPolicyOpen ? (
          <PrivacyPolicyPage onBackHome={handleClosePrivacyPolicy} />
        ) : (
          <>
            {/* Hero Section with Fluid Organic Waves & Reference Styling */}
            <div id="home">
              <HeroSection
                onExploreCatalogue={() => handleNavigate('catalogue')}
                onOpenEnquiryModal={() => handleOpenGeneralEnquiry()}
                onSelectProductById={handleSelectProductById}
              />
            </div>

            {/* Interactive Materials Catalogue with Search & Category Filtering */}
            <ProductCatalogue
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              onOpenProductDetail={(prod) => setActiveDetailProduct(prod)}
              onOpenEnquiryModal={() => handleOpenGeneralEnquiry()}
            />

            {/* 14 Product Categories Highlighting */}
            <CategoryHighlights onSelectCategory={handleSelectCategoryFromAnywhere} />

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
          </>
        )}
      </main>

      {/* Quiet, Comprehensive Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategoryFromAnywhere}
        onOpenPrivacyPolicy={handleOpenPrivacyPolicy}
        onOpenCookiePreferences={openPreferences}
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

      {/* Cookie Consent Banner & Preferences Modal */}
      <CookieConsentBanner onOpenPrivacyPolicy={handleOpenPrivacyPolicy} />
      <CookiePreferencesModal onOpenPrivacyPolicy={handleOpenPrivacyPolicy} />
    </div>
  );
}

export default function App() {
  return (
    <CookieConsentProvider>
      <AppShell />
    </CookieConsentProvider>
  );
}
