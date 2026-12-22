import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Send, CheckCircle, Copy, Check, Mail } from 'lucide-react';
import { BUSINESS_CONFIG, getEmailUrl } from '../data/businessConfig';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-char-950/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="crop relative bg-white border-2 border-char-900 max-w-lg w-full p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 grid size-9 place-items-center border-2 border-char-900 bg-white text-char-900 hover:bg-char-900 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        {!submitted ? (
          <div>
            <div className="border-b-2 border-char-900 pb-4 mb-6 pr-10">
              <p className="spec text-signal-700">Direct Quote &amp; Consultation</p>
              <h3 className="mt-1 h-display text-3xl text-char-950 leading-none">
                Enquire with {BUSINESS_CONFIG.brandName}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block spec text-char-700 mb-1.5">Your Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anand Kumar"
                  className={`w-full px-3.5 py-2.5 text-sm bg-concrete-50 border-2 focus:outline-none focus:bg-white ${
                    errors.name ? 'border-red-600' : 'border-concrete-300 focus:border-char-900 text-char-950'
                  }`}
                />
                {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block spec text-char-700 mb-1.5">
                  Phone Number (Call / WhatsApp) *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 8217397698"
                  className={`w-full px-3.5 py-2.5 text-sm bg-concrete-50 border-2 focus:outline-none focus:bg-white ${
                    errors.phone ? 'border-red-600' : 'border-concrete-300 focus:border-char-900 text-char-950'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block spec text-char-700 mb-1.5">
                  Product Category of Interest
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-concrete-50 border-2 border-concrete-300 focus:border-char-900 focus:bg-white focus:outline-none text-char-950"
                >
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block spec text-char-700 mb-1.5">
                  Requirements &amp; Approximate Area
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Need 400 sq.ft fluted louvers for living room TV unit and 1000 sq.ft SPC flooring in Kushalnagar..."
                  className="w-full px-3.5 py-2.5 text-sm bg-concrete-50 border-2 border-concrete-300 focus:border-char-900 focus:bg-white focus:outline-none text-char-950"
                />
              </div>

              <div className="pt-2">
                <button type="submit" className="btn btn-signal w-full justify-center">
                  <Send className="size-4" aria-hidden="true" />
                  <span>Format &amp; Submit Enquiry</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-2">
            <div className="grid size-12 place-items-center bg-signal-500 text-white mb-4">
              <CheckCircle className="size-6" aria-hidden="true" />
            </div>

            <h3 className="h-display text-3xl text-char-950 leading-none mb-2">
              Enquiry Ready
            </h3>
            <p className="text-sm text-char-600 mb-6">
              Connect with our Kudlur showroom team via WhatsApp or email to send your requirements directly.
            </p>

            <div className="space-y-2.5">
              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-signal w-full justify-center"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>Send via WhatsApp Now</span>
              </a>

              <a
                href={getEmailMessageUrl()}
                className="btn btn-dark w-full justify-center text-sm"
              >
                <Mail className="size-4 text-signal-400" aria-hidden="true" />
                <span>Email to {BUSINESS_CONFIG.email}</span>
              </a>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn btn-ghost text-xs py-2.5 px-3"
                >
                  {copied ? <Check className="size-3.5 text-signal-600" /> : <Copy className="size-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="btn btn-ghost text-xs py-2.5 px-3"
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
