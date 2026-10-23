import React from 'react';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import { KshitiLogo } from './KshitiLogo';
import { BUSINESS_CONFIG, getWhatsAppUrl, getTelUrl } from '../data/businessConfig';
import { PRODUCT_CATEGORIES } from '../data/products';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 sm:pb-16 border-t border-slate-900">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Identity Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center">
              <KshitiLogo variant="horizontal" size="md" />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Premium distributor and supplier of WPC boards, waterproof doors, PVC marble sheets, fluted louvers, and SPC flooring in Kudlur, Kushalnagar, Kodagu, Karnataka.
            </p>

            <div className="text-xs text-slate-400 pt-1">
              <div className="font-medium text-slate-300">Legal Entity:</div>
              <div className="text-slate-400 font-semibold">{BUSINESS_CONFIG.legalName}</div>
            </div>

            {/* Direct Connect Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 text-xs font-semibold hover:bg-emerald-900 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href={getTelUrl()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-200 border border-slate-800 text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                Call Showroom
              </a>
            </div>
          </div>

          {/* Core Categories Directory */}
          <div className="lg:col-span-5">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-4">
              Material Categories
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {PRODUCT_CATEGORIES.slice(0, 10).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onNavigate('catalogue');
                  }}
                  className="text-left text-slate-400 hover:text-white transition-colors truncate"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Showroom & Hours */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-3">
              Showroom Location
            </div>

            <div className="flex items-start gap-2.5 text-slate-400">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>{BUSINESS_CONFIG.fullAddress}</span>
            </div>

            <div className="flex items-center gap-2.5 text-slate-400">
              <Phone className="w-4 h-4 text-orange-500 shrink-0" />
              <span>{BUSINESS_CONFIG.primaryPhone}</span>
            </div>

            <a
              href={`mailto:${BUSINESS_CONFIG.email}`}
              className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors group"
              aria-label={`Email Kshiti Enterprises at ${BUSINESS_CONFIG.email}`}
            >
              <Mail className="w-4 h-4 text-orange-500 shrink-0 group-hover:text-orange-400" />
              <span className="underline decoration-slate-700 underline-offset-4 group-hover:decoration-orange-400 break-all">{BUSINESS_CONFIG.email}</span>
            </a>

            <div className="pt-2 border-t border-slate-900 text-slate-400 space-y-1">
              <div className="font-medium text-slate-300">Business Hours:</div>
              <div>{BUSINESS_CONFIG.workingHours.weekdays}</div>
              <div>{BUSINESS_CONFIG.workingHours.sunday}</div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. All rights reserved.
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-[11px]">
            <span>Product Catalogue &amp; Enquiry Portal</span>
            <span aria-hidden="true">·</span>
            <span>Opp. Unique Academy School, Kudlur, Kushalnagar, Kodagu, Karnataka - 571232</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
