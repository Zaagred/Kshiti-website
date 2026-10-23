import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { getWhatsAppUrl, getTelUrl, BUSINESS_CONFIG } from '../data/businessConfig';

interface FloatingActionsProps {
  onOpenEnquiryModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenEnquiryModal }) => {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <aside
        aria-label="Direct enquiry quick actions"
        className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-3 animate-in fade-in"
      >
        <button
          onClick={onOpenEnquiryModal}
          className="px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white shadow-lg border border-slate-200/80 rounded-full hover:bg-slate-50 transition-all hover:shadow-xl"
        >
          Quick Quote Form
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-14 h-14 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-full shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all"
          aria-label="Chat with Kshiti Enterprises on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="sr-only">Chat on WhatsApp</span>

          {/* Hover Tooltip */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-slate-900 text-white text-[11px] font-semibold py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            WhatsApp {BUSINESS_CONFIG.whatsappDisplay}
          </span>
        </a>
      </aside>

      {/* Mobile Sticky Action Bar (Strictly < 15% viewport height) */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-2xl"
      >
        <div className="grid grid-cols-2 gap-2">
          <a
            href={getTelUrl()}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-slate-800 bg-slate-100 active:bg-slate-200 rounded-xl transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-orange-600" />
            <span>Call Showroom</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-green-600 active:from-emerald-700 active:to-green-700 rounded-xl shadow transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </nav>
    </>
  );
};
