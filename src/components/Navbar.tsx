import React, { useEffect, useState } from 'react';
import { Menu, X, PhoneCall, MessageCircle, ArrowRight } from 'lucide-react';
import { KshitiLogo } from './KshitiLogo';
import brandLogo from '../assets/images/logo_header_white_text.png';
import { BUSINESS_CONFIG, getWhatsAppUrl, getTelUrl } from '../data/businessConfig';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenEnquiryModal: () => void;
  forceSolidBg?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenEnquiryModal,
  forceSolidBg = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'catalogue', label: 'Catalogue' },
    { id: 'applications', label: 'Applications' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        forceSolidBg || isScrolled || mobileMenuOpen
          ? 'bg-black/92 backdrop-blur-md border-b border-white/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-x flex min-h-[5.5rem] sm:min-h-[6.5rem] lg:min-h-[7.25rem] py-2.5 sm:py-3 items-center justify-between gap-8">
        {/* Zone 1: Official Kshiti Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-500"
          aria-label={BUSINESS_CONFIG.brandName}
        >
          <KshitiLogo
            variant="horizontal"
            size="lg"
            imageSrc={brandLogo}
            imageClassName="h-16 sm:h-20 md:h-24 lg:h-28 w-auto"
          />
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                data-active={isActive ? 'true' : 'false'}
                className="nav-link shrink-0"
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiryModal}
            className="btn btn-signal hidden sm:inline-flex text-base py-3 px-6 shrink-0"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid size-11 place-items-center border-2 border-white/40 text-white hover:border-signal-500 hover:bg-signal-500 transition-colors lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-white/15 bg-black/95 backdrop-blur-md text-white lg:hidden max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
        >
          <ul className="container-x pt-2 pb-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full py-4 flex items-center justify-between font-display text-2xl font-semibold tracking-wide uppercase transition-colors ${
                      isActive ? 'text-signal-400' : 'text-white hover:text-signal-400'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="size-5 text-signal-400" aria-hidden="true" />
                  </button>
                </li>
              );
            })}

            <li className="pt-5 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiryModal();
                }}
                className="btn btn-signal w-full justify-center"
              >
                Get a Quote
              </button>

              <div className="space-y-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark border-white/25 text-xs py-2.5 px-3 w-full justify-center"
                >
                  <MessageCircle className="size-4 text-signal-400" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={getTelUrl(BUSINESS_CONFIG.primaryPhone)}
                    className="btn btn-ghost-light text-xs py-2.5 px-2 justify-center tabular-nums"
                  >
                    <PhoneCall className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_CONFIG.primaryPhone}</span>
                  </a>
                  <a
                    href={getTelUrl(BUSINESS_CONFIG.secondaryPhone)}
                    className="btn btn-ghost-light text-xs py-2.5 px-2 justify-center tabular-nums"
                  >
                    <PhoneCall className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_CONFIG.secondaryPhone}</span>
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
