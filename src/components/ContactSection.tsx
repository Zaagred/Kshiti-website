import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl, getTelUrl } from '../data/businessConfig';
import { PRODUCT_CATEGORIES } from '../data/products';
import { ShowroomMapEmbed } from './ShowroomMapEmbed';

interface ContactSectionProps {
  prefilledProduct?: string;
  onClearPrefilledProduct?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledProduct,
  onClearPrefilledProduct,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    prefilledProduct ? 'Specific Product Enquiry' : 'WPC Boards & Sheets'
  );
  const [projectType, setProjectType] = useState('Home Renovation / New House');
  const [message, setMessage] = useState(
    prefilledProduct ? `I am interested in ${prefilledProduct}. Please share rates and available thickness options.` : ''
  );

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
      errs.phone = 'Please enter a valid phone number (e.g. +91 94816 97176).';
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
    <section id="contact" className="py-20 bg-white">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
            Direct Enquiries &amp; Showroom Visit
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            Connect with {BUSINESS_CONFIG.brandName}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Reach out for material specifications, sample viewing at our Kudlur, Kushalnagar showroom, or to receive quotes directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-start">
          
          {/* Left Column: Business Details & Showroom Location */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 font-display mb-6">
                Showroom &amp; Trading Office
              </h3>

              <div className="space-y-5 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Showroom Address</div>
                    <p className="text-slate-600 mt-0.5 text-xs sm:text-sm">
                      {BUSINESS_CONFIG.fullAddress}
                    </p>
                    <a
                      href={BUSINESS_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700 mt-1.5"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Direct Phone Numbers</div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5 text-xs sm:text-sm">
                      <a href={getTelUrl(BUSINESS_CONFIG.primaryPhone)} className="text-slate-700 hover:text-orange-600 font-medium">
                        {BUSINESS_CONFIG.primaryPhone}
                      </a>
                      <a href={getTelUrl(BUSINESS_CONFIG.secondaryPhone)} className="text-slate-700 hover:text-orange-600 font-medium">
                        {BUSINESS_CONFIG.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">WhatsApp Enquiry Line</div>
                    <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
                      Fastest response for rate cards &amp; product availability.
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 mt-1"
                    >
                      <span>Chat on {BUSINESS_CONFIG.whatsappDisplay}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Official Business Email</div>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.email}`}
                      className="text-orange-600 hover:text-orange-700 font-semibold text-xs sm:text-sm mt-0.5 block underline underline-offset-2 break-all"
                      aria-label={`Email Kshiti Enterprises at ${BUSINESS_CONFIG.email}`}
                    >
                      {BUSINESS_CONFIG.email}
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5 pt-2 border-t border-slate-200/80">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-slate-900">Showroom Hours</div>
                    <div className="text-slate-600 mt-0.5">{BUSINESS_CONFIG.workingHours.weekdays}</div>
                    <div className="text-slate-600">{BUSINESS_CONFIG.workingHours.sunday}</div>
                  </div>
                </div>

              </div>
            </div>

            {/* Google Maps Location Embed */}
            <ShowroomMapEmbed heightClass="h-72 sm:h-80 lg:h-80 xl:h-96" />

            {/* Service Region Notice */}
            <div className="p-4 rounded-xl bg-orange-50/60 border border-orange-100 text-xs text-slate-600">
              <strong className="text-slate-900">Primary Delivery Areas:</strong> Kudlur, Kushalnagar, Madikeri, Somwarpet, Virajpet, Shanivarasanthe, Sakleshpur, Hassan, and all surrounding taluks of Kodagu and Karnataka.
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-lg relative">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display">
                    Send Material Enquiry
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill in your details below to prepare an itemised material enquiry.
                  </p>
                </div>
                {prefilledProduct && (
                  <button
                    onClick={onClearPrefilledProduct}
                    className="text-[11px] text-orange-600 hover:underline"
                  >
                    Clear prefilled item
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="enquiry-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Gowda / Arch. Priya"
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                      errors.name ? 'border-red-500 bg-red-50/30' : 'border-slate-200 text-slate-900'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                {/* Phone & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number (Call / WhatsApp) *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 94816 97176"
                      className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                        errors.phone ? 'border-red-500 bg-red-50/30' : 'border-slate-200 text-slate-900'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="enquiry-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                        errors.email ? 'border-red-500 bg-red-50/30' : 'border-slate-200 text-slate-900'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Category & Project Type Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-category" className="block text-xs font-semibold text-slate-700 mb-1">
                      Material Category
                    </label>
                    <select
                      id="enquiry-category"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900"
                    >
                      {prefilledProduct && <option value="Specific Product Enquiry">Product: {prefilledProduct}</option>}
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enquiry-project" className="block text-xs font-semibold text-slate-700 mb-1">
                      Project Type
                    </label>
                    <select
                      id="enquiry-project"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900"
                    >
                      <option value="Home Renovation / New House">Home Construction / Renovation</option>
                      <option value="Resort / Homestay / Hospitality">Resort / Homestay (Coorg)</option>
                      <option value="Commercial / Office Space">Commercial / Office Interior</option>
                      <option value="Architect / Interior Designer Specification">Architect / Interior Designer</option>
                      <option value="Carpenter / Contractor Bulk Order">Carpenter / Contractor</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="enquiry-message" className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Requirements &amp; Measurements
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your room size, preferred finishes (e.g. Teak louver, Calacatta marble, 5mm SPC oak), or square footage..."
                    className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold tracking-wide uppercase text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 rounded-xl shadow-md transition-all active:scale-[0.99]"
                  >
                    <Send className="w-4 h-4" />
                    Prepare &amp; Submit Enquiry
                  </button>
                </div>

                <div className="text-[11px] text-slate-400 text-center pt-1">
                  Catalogue only · No online payments · Instant quotation assistance via WhatsApp &amp; phone.
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>

      {/* Honest Frontend Submission Feedback Modal */}
      {submittedData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-center text-slate-900 font-display mb-2">
              Enquiry Formatted Successfully!
            </h3>

            <p className="text-xs text-slate-600 text-center mb-6 leading-relaxed">
              Your enquiry has been compiled. You can send it directly to our team on WhatsApp for an immediate response, or copy the formatted text.
            </p>

            {/* Formatted Payload Display */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-2 mb-6 font-mono text-slate-700">
              <div><span className="text-slate-400">Recipient:</span> {BUSINESS_CONFIG.brandName}</div>
              <div><span className="text-slate-400">Name:</span> {submittedData.name}</div>
              <div><span className="text-slate-400">Phone:</span> {submittedData.phone}</div>
              <div><span className="text-slate-400">Category:</span> {submittedData.category}</div>
              <div><span className="text-slate-400">Project:</span> {submittedData.projectType}</div>
              <div className="pt-1 border-t border-slate-200">
                <span className="text-slate-400">Note:</span> {submittedData.message}
              </div>
            </div>

            {/* Conversion Actions */}
            <div className="space-y-3">
              <a
                href={generateEnquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-xl shadow transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send Immediately via WhatsApp
              </a>

              <a
                href={generateEnquiryEmailUrl()}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4 text-orange-600" />
                <span>Email Directly to {BUSINESS_CONFIG.email}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied!' : 'Copy Summary'}
                </button>

                <button
                  onClick={() => setSubmittedData(null)}
                  className="py-2.5 px-3 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 text-center mt-4">
              Demonstration note: Readily connects to standard webhook / email service.
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
