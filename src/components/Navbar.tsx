import React, { useState } from 'react';
import { Menu, X, PhoneCall, MessageCircle } from 'lucide-react';
import { KshitiLogo } from './KshitiLogo';
import brandLogo from '../assets/images/regenerated_image_1791552506729.png';
import { BUSINESS_CONFIG, getWhatsAppUrl, getTelUrl } from '../data/businessConfig';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenEnquiryModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenEnquiryModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'assembly-view', label: '3D Assembly' },
    { id: 'catalogue', label: 'Catalogue' },
    { id: 'applications', label: 'Applications' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-orange-100/70 shadow-xs transition-shadow">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        <div className="flex items-center justify-between gap-6 py-2 sm:py-2.5 transition-all">
          {/* Zone 1: Official Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center shrink-0 hover:opacity-95 transition-opacity py-0.5"
            aria-label="Kshiti Enterprises - Premium WPC | PVC | Interior Solutions"
          >
            <KshitiLogo
              variant="horizontal"
              size="lg"
              imageSrc={brandLogo}
              imageClassName="h-24 sm:h-28 md:h-32 lg:h-36 xl:h-40 w-auto"
            />
          </a>

          {/* Zone 2: Navigation Links (Harmonized with landing page sunset palette) */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-3 xl:gap-5 text-sm lg:text-base font-semibold">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 lg:px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'text-rose-600 font-bold bg-gradient-to-r from-rose-500/10 via-orange-500/10 to-amber-500/15 border border-rose-200/70 shadow-xs'
                      : 'text-slate-700 hover:text-orange-600 hover:bg-orange-50/70'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-rose-500 to-orange-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Quick Contact Pills & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Quick Showroom Phone on Widescreen */}
            <a
              href={getTelUrl()}
              className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-orange-600 bg-orange-50/70 hover:bg-orange-100 rounded-full transition-colors border border-orange-200/60"
            >
              <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
              <span>{BUSINESS_CONFIG.primaryPhone}</span>
            </a>

            <button
              onClick={onOpenEnquiryModal}
              className="hidden sm:inline-flex items-center justify-center px-6 lg:px-7 py-2.5 lg:py-3 text-xs lg:text-sm font-bold tracking-wide uppercase text-white bg-gradient-to-r from-rose-600 via-red-500 to-orange-500 rounded-full shadow-md shadow-rose-500/20 hover:shadow-lg hover:shadow-orange-500/30 hover:from-rose-700 hover:via-red-600 hover:to-orange-600 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Enquire Now
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2.5 rounded-xl text-slate-700 hover:text-orange-600 hover:bg-orange-50/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-orange-100 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-4 py-2.5 rounded-xl text-base font-medium transition-all ${
                  activeSection === link.id
                    ? 'bg-gradient-to-r from-rose-50 to-orange-50 text-rose-600 font-bold border border-rose-200/60'
                    : 'text-slate-700 hover:bg-orange-50/60 hover:text-orange-600'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-4 border-t border-orange-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiryModal();
                }}
                className="w-full flex items-center justify-center py-3 text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-rose-600 via-red-500 to-orange-500 rounded-full shadow-md shadow-rose-500/25"
              >
                Send Enquiry
              </button>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-emerald-800 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  WhatsApp
                </a>
                <a
                  href={getTelUrl()}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-slate-600" />
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
