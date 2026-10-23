import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Send, CheckCircle, Copy, Check, Mail } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl, getEmailUrl } from '../data/businessConfig';
import { PRODUCT_CATEGORIES } from '../data/products';

interface GeneralEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: string;
}

export const GeneralEnquiryModal: React.FC<GeneralEnquiryModalProps> = ({
  isOpen,
  onClose,
  initialProduct,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(PRODUCT_CATEGORIES[0].name);
  const [notes, setNotes] = useState(
    initialProduct ? `Inquiring about specifications and pricing for ${initialProduct}.` : ''
  );
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setNotes(`Inquiring about specifications and pricing for ${initialProduct}.`);
    }
  }, [initialProduct]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Please enter your name.';
    if (!phone.trim()) {
      errs.phone = 'Please enter your phone number.';
    } else if (!/^[0-9+\s-]{8,15}$/.test(phone.trim())) {
      errs.phone = 'Please enter a valid phone number.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const getWhatsAppMessageUrl = () => {
    const text = `Hello ${BUSINESS_CONFIG.brandName},\nName: ${name}\nPhone: ${phone}\nCategory: ${category}\nDetails: ${notes || 'Requesting product options and quotation.'}`;
    return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const getEmailMessageUrl = () => {
    const subject = `Enquiry for ${category} - ${name}`;
    const body = `Hello ${BUSINESS_CONFIG.brandName},\n\nName: ${name}\nPhone: ${phone}\nCategory: ${category}\nNotes: ${notes || 'Requesting product options and quotation.'}\n\nPlease share material availability, samples and quotation.`;
    return getEmailUrl(subject, body);
  };

  const handleCopy = () => {
    const text = `Enquiry for ${BUSINESS_CONFIG.brandName}\nName: ${name}\nPhone: ${phone}\nCategory: ${category}\nNotes: ${notes}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Direct Quote &amp; Consultation
              </span>
              <h3 className="text-2xl font-bold text-slate-900 font-display mt-1">
                Enquire with {BUSINESS_CONFIG.brandName}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Tell us your requirement. We respond with material availability, samples, and rate cards.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anand Kumar"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-200 text-slate-900'
                  }`}
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number (Call / WhatsApp) *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 94816 97176"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.phone ? 'border-red-500 bg-red-50/20' : 'border-slate-200 text-slate-900'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Product Category of Interest
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900"
                >
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Requirements &amp; Approximate Area
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Need 400 sq.ft fluted louvers for living room TV unit and 1000 sq.ft SPC flooring in Kushalnagar..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold tracking-wide uppercase text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 rounded-xl shadow transition-all active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  Format &amp; Submit Enquiry
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 font-display mb-1">
              Enquiry Ready!
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              Connect with our Kudlur, Kushalnagar showroom team via WhatsApp to send your specifications directly.
            </p>

            <div className="space-y-3">
              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-xl shadow transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp Now
              </a>

              <a
                href={getEmailMessageUrl()}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4 text-orange-600" />
                <span>Email to {BUSINESS_CONFIG.email}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy Text'}
                </button>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="py-2.5 px-3 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
