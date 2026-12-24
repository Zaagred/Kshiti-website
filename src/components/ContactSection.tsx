import React, { useState, useEffect } from 'react';
import { MapPin, Phone, MessageCircle, Mail, Clock, Send, CheckCircle, Copy, Check, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl, getTelUrl } from '../data/businessConfig';
import { ShowroomMapEmbed } from './ShowroomMapEmbed';

const WPC_ENQUIRY_CATEGORIES = [
  'Doors and Windows',
  'Beams and Columns',
  'Cladding',
  'Decking',
  'Railings and Fence',
  'Roofing',
  'Flooring',
  'Multiple WPC Products / Full Site',
] as const;

interface ContactSectionProps {
  prefilledProduct?: string;
  onClearPrefilledProduct: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledProduct,
  onClearPrefilledProduct,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(WPC_ENQUIRY_CATEGORIES[0]);
  const [projectType, setProjectType] = useState('Home Renovation / New House');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (prefilledProduct) {
      setSelectedCategory('Specific Product Enquiry');
      setMessage(`Enquiring about: ${prefilledProduct}. Please share availability, dimensions, and pricing.`);
    }
  }, [prefilledProduct]);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    email: string;
    category: string;
    projectType: string;
    message: string;
  } | null>(null);

  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Please provide your full name.';
    if (!phone.trim()) {
      errs.phone = 'Please provide your contact phone number.';
    } else if (!/^[0-9+\s-]{8,15}$/.test(phone.trim())) {
      errs.phone = 'Please enter a valid phone number (e.g. +91 8217397698).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmittedData({
      name,
      phone,
      email,
      category: selectedCategory,
      projectType,
      message: message.trim() || 'General enquiry regarding material options, pricing and catalogue.',
    });
  };

  const handleCopy = () => {
    if (!submittedData) return;
    const textToCopy = `Enquiry for ${BUSINESS_CONFIG.brandName}\nName: ${submittedData.name}\nPhone: ${submittedData.phone}\nCategory: ${submittedData.category}\nProject: ${submittedData.projectType}\nMessage: ${submittedData.message}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateEnquiryWhatsAppUrl = () => {
    if (!submittedData) return getWhatsAppUrl();
    const text = `Hello ${BUSINESS_CONFIG.brandName},\nMy name is ${submittedData.name}.\nContact: ${submittedData.phone}\nInterested In: ${submittedData.category}\nProject: ${submittedData.projectType}\nDetails: ${submittedData.message}`;
    return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const generateEnquiryEmailUrl = () => {
    if (!submittedData) return `mailto:${BUSINESS_CONFIG.email}`;
    const subject = `Enquiry for ${submittedData.category} - ${submittedData.name}`;
    const body = `Hello ${BUSINESS_CONFIG.brandName},\n\nName: ${submittedData.name}\nPhone: ${submittedData.phone}\n${submittedData.email ? `Email: ${submittedData.email}\n` : ''}Category: ${submittedData.category}\nProject: ${submittedData.projectType}\nDetails: ${submittedData.message}\n\nPlease share material availability, samples and quotation.`;
    return `mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <section id="contact" className="grid-paper py-20 sm:py-24 border-b-2 border-char-900">
        <div className="container-x">
          {/* Section Heading */}
          <div className="max-w-3xl mb-12">
            <p className="eyebrow">06 / Showroom &amp; Enquiries</p>
            <h2 className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-char-950">
              Connect With{' '}
              <span className="text-signal-700">{BUSINESS_CONFIG.brandName}.</span>
            </h2>
            <p className="mt-4 text-base text-char-600 leading-relaxed max-w-2xl">
              Visit our Kudlur, Kushalnagar showroom to inspect physical WPC profiles, or submit your sizes and requirements below for a direct WhatsApp or email quote.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Showroom Ledger & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border-2 border-char-900 bg-white p-6 sm:p-8">
                <div className="border-b-2 border-char-900 pb-4 mb-6">
                  <p className="spec text-signal-700">Showroom &amp; Trading Office</p>
                  <h3 className="mt-1 h-display text-2xl text-char-950">
                    Kudlur, Kushalnagar
                  </h3>
                </div>

                <div className="space-y-5 text-sm">
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <span className="grid size-9 place-items-center bg-char-900 text-signal-500 shrink-0 mt-0.5">
                      <MapPin className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-base font-bold uppercase text-char-950">
                        Showroom Address
                      </div>
                      <p className="text-char-600 mt-0.5 text-sm leading-relaxed">
                        {BUSINESS_CONFIG.fullAddress}
                      </p>
                      <a
                        href={BUSINESS_CONFIG.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs uppercase text-signal-700 hover:underline mt-1.5"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Direct Phone */}
                  <div className="flex items-start gap-3.5">
                    <span className="grid size-9 place-items-center bg-char-900 text-signal-500 shrink-0 mt-0.5">
                      <Phone className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-base font-bold uppercase text-char-950">
                        Direct Phone
                      </div>
                      <a
                        href={getTelUrl(BUSINESS_CONFIG.primaryPhone)}
                        className="block mt-0.5 font-mono text-sm font-medium text-char-900 hover:text-signal-700 tabular-nums"
                      >
                        {BUSINESS_CONFIG.primaryPhone}
                      </a>
                      <a
                        href={getTelUrl(BUSINESS_CONFIG.secondaryPhone)}
                        className="block mt-0.5 font-mono text-sm font-medium text-char-900 hover:text-signal-700 tabular-nums"
                      >
                        {BUSINESS_CONFIG.secondaryPhone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <span className="grid size-9 place-items-center bg-char-900 text-signal-500 shrink-0 mt-0.5">
                      <MessageCircle className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-base font-bold uppercase text-char-950">
                        WhatsApp Enquiry Line
                      </div>
                      <p className="text-char-600 text-xs mt-0.5">
                        Fastest response for rate cards &amp; stock checks.
                      </p>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-signal-700 hover:underline mt-1"
                      >
                        <span>Chat on {BUSINESS_CONFIG.whatsappDisplay}</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <span className="grid size-9 place-items-center bg-char-900 text-signal-500 shrink-0 mt-0.5">
                      <Mail className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-base font-bold uppercase text-char-950">
                        Official Email
                      </div>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}`}
                        className="text-char-900 hover:text-signal-700 font-mono text-xs sm:text-sm mt-0.5 block underline underline-offset-4 break-all"
                        aria-label={`Email Kshiti Enterprises at ${BUSINESS_CONFIG.email}`}
                      >
                        {BUSINESS_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start gap-3.5 pt-4 border-t border-concrete-200">
                    <span className="grid size-9 place-items-center bg-concrete-100 border border-char-900 text-char-900 shrink-0 mt-0.5">
                      <Clock className="size-4" aria-hidden="true" />
                    </span>
                    <div className="text-xs space-y-0.5">
                      <div className="font-display text-base font-bold uppercase text-char-950">
                        Showroom Hours
                      </div>
                      <div className="text-char-600">{BUSINESS_CONFIG.workingHours.weekdays}</div>
                      <div className="text-char-600">{BUSINESS_CONFIG.workingHours.sunday}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Showroom Map */}
              <ShowroomMapEmbed heightClass="h-64 sm:h-72" />
            </div>

            {/* Right Column: Crop-Marked Material Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="crop border-2 border-char-900 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-char-900 pb-4 mb-6">
                  <div>
                    <p className="spec text-signal-700">Direct Quotation</p>
                    <h3 className="mt-1 h-display text-3xl text-char-950">
                      Send Material Enquiry
                    </h3>
                  </div>
                  {prefilledProduct && (
                    <button
                      type="button"
                      onClick={onClearPrefilledProduct}
                      className="spec text-signal-700 hover:underline"
                    >
                      Clear prefilled item
                    </button>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="enquiry-name" className="block spec text-char-700 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ramesh Gowda / Arch. Priya"
                      className={`w-full px-4 py-3 text-sm bg-concrete-50 border-2 focus:outline-none focus:bg-white ${
                        errors.name ? 'border-red-600' : 'border-concrete-300 focus:border-char-900 text-char-950'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enquiry-phone" className="block spec text-char-700 mb-1.5">
                        Phone Number (Call / WhatsApp) *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 8217397698"
                        className={`w-full px-4 py-3 text-sm bg-concrete-50 border-2 focus:outline-none focus:bg-white ${
                          errors.phone ? 'border-red-600' : 'border-concrete-300 focus:border-char-900 text-char-950'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="enquiry-email" className="block spec text-char-700 mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className={`w-full px-4 py-3 text-sm bg-concrete-50 border-2 focus:outline-none focus:bg-white ${
                          errors.email ? 'border-red-600' : 'border-concrete-300 focus:border-char-900 text-char-950'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enquiry-category" className="block spec text-char-700 mb-1.5">
                        Material Category
                      </label>
                      <select
                        id="enquiry-category"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-concrete-50 border-2 border-concrete-300 focus:border-char-900 focus:bg-white focus:outline-none text-char-950"
                      >
                        {prefilledProduct && <option value="Specific Product Enquiry">Product: {prefilledProduct}</option>}
                        {WPC_ENQUIRY_CATEGORIES.map((categoryName) => (
                          <option key={categoryName} value={categoryName}>
                            {categoryName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="enquiry-project" className="block spec text-char-700 mb-1.5">
                        Project Type
                      </label>
                      <select
                        id="enquiry-project"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-concrete-50 border-2 border-concrete-300 focus:border-char-900 focus:bg-white focus:outline-none text-char-950"
                      >
                        <option value="Home Renovation / New House">Home Construction / Renovation</option>
                        <option value="Resort / Homestay / Hospitality">Resort / Homestay (Coorg)</option>
                        <option value="Commercial / Office Space">Commercial / Office Interior</option>
                        <option value="Architect / Interior Designer Specification">Architect / Interior Designer</option>
                        <option value="Carpenter / Contractor Bulk Order">Carpenter / Contractor</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-message" className="block spec text-char-700 mb-1.5">
                      Requirements &amp; Measurements
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify sizes, preferred colours, quantities, or application (e.g. 110×55 mm Vascal door frame, 220×25 mm fluted panel, 150×25 mm decking)..."
                      className="w-full px-4 py-3 text-sm bg-concrete-50 border-2 border-concrete-300 focus:border-char-900 focus:bg-white focus:outline-none text-char-950"
                    />
                  </div>

                  <div className="pt-2">
                    <button type="submit" className="btn btn-signal w-full justify-center py-3.5">
                      <Send className="size-4" aria-hidden="true" />
                      <span>Prepare &amp; Submit Enquiry</span>
                    </button>
                  </div>

                  <p className="spec text-char-500 text-center">
                    Catalogue only · No online payments · Direct WhatsApp &amp; phone quotation
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Honest Frontend Submission Feedback Modal */}
        {submittedData && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-char-950/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <div className="crop bg-white border-2 border-char-900 max-w-lg w-full p-6 sm:p-8">
              <div className="grid size-12 place-items-center bg-signal-500 text-white mb-5">
                <CheckCircle className="size-6" aria-hidden="true" />
              </div>

              <h3 className="h-display text-3xl text-char-950 leading-none mb-2">
                Enquiry Ready for Dispatch
              </h3>

              <p className="text-sm text-char-600 mb-6 leading-relaxed">
                Send your compiled specification sheet directly to our Kudlur showroom team via WhatsApp or email.
              </p>

              <div className="bg-concrete-50 border-2 border-concrete-300 p-4 text-xs space-y-1.5 mb-6 font-mono text-char-800">
                <div><span className="text-char-500">TO:</span> {BUSINESS_CONFIG.brandName}</div>
                <div><span className="text-char-500">NAME:</span> {submittedData.name}</div>
                <div><span className="text-char-500">PHONE:</span> {submittedData.phone}</div>
                <div><span className="text-char-500">CATEGORY:</span> {submittedData.category}</div>
                <div><span className="text-char-500">PROJECT:</span> {submittedData.projectType}</div>
                <div className="pt-1.5 border-t border-concrete-200">
                  <span className="text-char-500">NOTE:</span> {submittedData.message}
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={generateEnquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-signal w-full justify-center"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>Send via WhatsApp Now</span>
                </a>

                <a
                  href={generateEnquiryEmailUrl()}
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
                    onClick={() => setSubmittedData(null)}
                    className="btn btn-ghost text-xs py-2.5 px-3"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Keystone Red Pre-Footer CTA Band */}
      <section className="relative overflow-hidden bg-signal-500 text-white border-b-2 border-char-900">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-20 h-[22rem] w-auto opacity-15"
          viewBox="0 0 400 400"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
        >
          <path d="M40 360h320M80 360V120h240v240M80 120l120-80 120 80M140 360V220h120v140M80 200h240M80 280h240" />
          <path d="M60 380v-30M340 380v-30M60 380h280" strokeDasharray="6 6" />
        </svg>

        <div className="container-x relative grid gap-8 py-14 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="spec font-medium text-white/90">Next Step</p>
            <h2 className="mt-2 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-white">
              Have a Site? Let&rsquo;s Price Your Materials.
            </h2>
            <p className="mt-4 max-w-xl text-base sm:text-lg text-white/90 leading-relaxed">
              Call our Kudlur showroom or message your square-footage breakdown on WhatsApp for prompt availability and rate cards.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark btn-lg"
            >
              <MessageCircle className="size-5 text-signal-400" aria-hidden="true" />
              <span>WhatsApp Showroom</span>
            </a>
            <a href={getTelUrl(BUSINESS_CONFIG.primaryPhone)} className="btn btn-ghost-light btn-lg tabular-nums">
              <Phone className="size-5" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.primaryPhone}</span>
            </a>
            <a href={getTelUrl(BUSINESS_CONFIG.secondaryPhone)} className="btn btn-ghost-light btn-lg tabular-nums">
              <Phone className="size-5" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.secondaryPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
