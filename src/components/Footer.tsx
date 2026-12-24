import React from 'react';
import { Phone, MessageCircle, Mail, ArrowUp } from 'lucide-react';
import { KshitiLogo } from './KshitiLogo';
import brandLogo from '../assets/images/regenerated_image_1791552506729.png';
import { BUSINESS_CONFIG, getWhatsAppUrl, getTelUrl } from '../data/businessConfig';
import { PRODUCT_CATEGORIES } from '../data/products';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectCategory: (categoryId: string) => void;
  onOpenPrivacyPolicy: () => void;
  onOpenCookiePreferences: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectCategory,
  onOpenPrivacyPolicy,
  onOpenCookiePreferences,
}) => {
  return (
    <footer className="bg-char-950 text-concrete-300 pb-20 sm:pb-0">
      <div className="container-x grid gap-12 pt-16 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        {/* Column 1: Brand & Direct Connect */}
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-block bg-concrete-50 px-4 py-2.5 border-2 border-white/20 hover:border-signal-500 transition-colors"
            aria-label={BUSINESS_CONFIG.brandName}
          >
            <KshitiLogo
              variant="horizontal"
              size="md"
              imageSrc={brandLogo}
              imageClassName="h-14 sm:h-16 w-auto mix-blend-multiply"
            />
          </a>

          <p className="mt-5 max-w-sm text-sm text-concrete-300 leading-relaxed">
            Supplier of WPC door and window frames, window shutters, beams and columns, fluted wall cladding, decking, railings, roofing tiles, and interior flooring cladding in Kudlur, Kushalnagar, Kodagu, Karnataka.
          </p>

          <p className="mt-5 spec text-concrete-400">
            {BUSINESS_CONFIG.legalName} · Pin {BUSINESS_CONFIG.pincode}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-signal text-xs py-2 px-4"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={getTelUrl()}
              className="btn btn-ghost-light text-xs py-2 px-4"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>Call</span>
            </a>
          </div>
        </div>

        {/* Column 2: Material Categories */}
        <div>
          <h2 className="spec text-signal-400">Materials</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onNavigate('catalogue');
                  }}
                  className="text-left text-concrete-200 hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Navigation */}
        <div>
          <h2 className="spec text-signal-400">Navigation</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {[
              { id: 'home', label: 'Home' },
              { id: 'categories', label: '14 Categories' },
              { id: 'catalogue', label: 'Full Catalogue' },
              { id: 'applications', label: 'Realised Spaces' },
              { id: 'about', label: 'About Showroom' },
              { id: 'contact', label: 'Enquiry & Map' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-concrete-200 hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Showroom Office */}
        <div>
          <h2 className="spec text-signal-400">Showroom Office</h2>
          <address className="mt-5 not-italic text-sm leading-relaxed text-concrete-200">
            Opp. Unique Academy School
            <br />
            Kudlur, Kushalnagar
            <br />
            Kodagu, Karnataka {BUSINESS_CONFIG.pincode}
          </address>

          <div className="mt-4 space-y-1">
            <a
              href={getTelUrl(BUSINESS_CONFIG.primaryPhone)}
              className="block font-display text-2xl font-semibold tracking-wide text-white hover:text-signal-400 tabular-nums leading-tight"
            >
              {BUSINESS_CONFIG.primaryPhone}
            </a>
            <a
              href={getTelUrl(BUSINESS_CONFIG.secondaryPhone)}
              className="block font-display text-2xl font-semibold tracking-wide text-white hover:text-signal-400 tabular-nums leading-tight"
            >
              {BUSINESS_CONFIG.secondaryPhone}
            </a>
          </div>

          <p className="mt-1">
            <a
              href={`mailto:${BUSINESS_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-sm text-concrete-200 hover:text-white hover:underline underline-offset-4 break-all"
            >
              <Mail className="size-3.5 text-signal-400 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.email}</span>
            </a>
          </p>

          <div className="mt-5 pt-4 border-t border-white/10 text-xs text-concrete-400 space-y-1">
            <div>{BUSINESS_CONFIG.workingHours.weekdays}</div>
            <div>{BUSINESS_CONFIG.workingHours.sunday}</div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-concrete-400">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. Kudlur, Kushalnagar, Kodagu.
            </p>
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="text-concrete-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="text-concrete-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="spec inline-flex items-center gap-1.5 text-white hover:text-signal-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
