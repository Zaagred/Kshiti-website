import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { getWhatsAppUrl, getTelUrl, BUSINESS_CONFIG } from '../data/businessConfig';

interface FloatingActionsProps {
  onOpenEnquiryModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenEnquiryModal }) => {
  return (
    <>
      {/* Desktop Floating Action Bar */}
      <aside
        aria-label="Direct enquiry quick actions"
        className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2"
      >
        <button
          type="button"
          onClick={onOpenEnquiryModal}
          className="btn btn-dark text-xs py-3 px-4 shadow-lg"
        >
          Quick Quote
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative grid size-12 place-items-center bg-signal-500 hover:bg-signal-400 border-2 border-char-950 text-white shadow-lg transition-colors"
          aria-label="Chat with Kshiti Enterprises on WhatsApp"
        >
          <MessageCircle className="size-6" aria-hidden="true" />
          <span className="sr-only">Chat on WhatsApp</span>

          <span className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap bg-char-950 border border-white/20 text-white font-mono text-[11px] py-1.5 px-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            WhatsApp {BUSINESS_CONFIG.whatsappDisplay}
          </span>
        </a>
      </aside>

      {/* Mobile Sticky Action Bar (Strictly < 15% viewport height) */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-concrete-50 border-t-2 border-char-900 px-3 py-2"
      >
        <div className="grid grid-cols-2 gap-2">
          <a
            href={getTelUrl()}
            className="btn btn-ghost text-xs py-2.5 px-3 justify-center bg-white"
          >
            <PhoneCall className="size-4 text-signal-600" aria-hidden="true" />
            <span>Call Showroom</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-signal text-xs py-2.5 px-3 justify-center"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </nav>
    </>
  );
};
