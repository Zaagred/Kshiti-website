import React from 'react';
import {
  ArrowLeft,
  Shield,
  Cookie,
  SlidersHorizontal,
  Phone,
  Mail,
  MapPin,
  Clock,
} from 'lucide-react';
import { BUSINESS_CONFIG, getTelUrl } from '../data/businessConfig';
import { useCookieConsent } from '../context/CookieConsentContext';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
}

const SECTIONS = [
  { id: 'info-collected', num: '01', title: 'Information We Collect' },
  { id: 'how-we-use', num: '02', title: 'How We Use Information' },
  { id: 'cookie-usage', num: '03', title: 'Cookie Usage' },
  { id: 'contact-form', num: '04', title: 'Contact Form Data Handling' },
  { id: 'data-security', num: '05', title: 'Data Protection & Security' },
  { id: 'third-party', num: '06', title: 'Third-Party Services' },
  { id: 'your-rights', num: '07', title: 'Your Privacy Rights & Contact' },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onBackHome,
}) => {
  const { consent, openPreferences } = useCookieConsent();

  const currentStatus = !consent
    ? 'Not set yet (optional cookies blocked)'
    : `Analytics: ${consent.analytics ? 'Enabled' : 'Disabled'} · Marketing: ${
        consent.marketing ? 'Enabled' : 'Disabled'
      }`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pt-[5.5rem] sm:pt-[6.5rem] lg:pt-[7.25rem] bg-concrete-50 min-h-screen">
      {/* Architectural Header Band */}
      <section className="grid-paper border-b-2 border-char-900 py-14 sm:py-20">
        <div className="container-x">
          <button
            type="button"
            onClick={onBackHome}
            className="btn btn-ghost text-xs! py-2! px-3.5! bg-white mb-8"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Website</span>
          </button>

          <div className="max-w-3xl">
            <p className="eyebrow">Legal &amp; Privacy Notice</p>
            <h1 className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-char-950">
              Privacy Policy &amp;{' '}
              <span className="text-signal-700">Cookie Notice.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-char-700 leading-relaxed">
              This policy explains how {BUSINESS_CONFIG.brandName} handles visitor information, contact enquiries, and cookie preferences on this website.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t-2 border-char-900 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-char-600 uppercase tracking-[0.1em]">
              <span>Last Updated: 24 Dec 2026</span>
              <span>Entity: {BUSINESS_CONFIG.legalName}</span>
            </div>

            <button
              type="button"
              onClick={openPreferences}
              className="btn btn-dark text-xs! py-2.5! px-4!"
            >
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              <span>Manage Cookie Preferences</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-14 sm:py-20">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Index Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[8.5rem]">
            <div className="border-2 border-char-900 bg-white p-5 sm:p-6">
              <p className="spec text-signal-700 pb-3 mb-3 border-b-2 border-char-900">
                Contents
              </p>
              <nav aria-label="Privacy policy sections">
                <ul className="space-y-2">
                  {SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className="w-full text-left flex items-baseline gap-3 py-1 text-sm text-char-700 hover:text-signal-700 transition-colors cursor-pointer"
                      >
                        <span className="font-mono text-xs text-signal-700 tabular-nums">
                          {sec.num}
                        </span>
                        <span className="font-medium">{sec.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 pt-4 border-t border-concrete-200">
                <p className="spec text-char-500">Current Cookie Setting</p>
                <p className="mt-1.5 text-xs text-char-800 font-medium leading-relaxed">
                  {currentStatus}
                </p>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="mt-3 text-xs font-mono uppercase tracking-[0.08em] text-signal-700 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Cookie className="size-3.5" aria-hidden="true" />
                  <span>Update preferences</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Policy Document Body */}
          <article className="lg:col-span-8 space-y-6">
            {/* 01 */}
            <section
              id="info-collected"
              className="scroll-mt-[8.5rem] border-2 border-char-900 bg-white p-6 sm:p-8"
            >
              <p className="spec text-signal-700">01 / Collection</p>
              <h2 className="mt-2 h-display text-3xl text-char-950 leading-none">
                What Information We Collect
              </h2>
              <div className="mt-4 space-y-3 text-sm sm:text-base text-char-700 leading-relaxed">
                <p>
                  We only collect information that you voluntarily choose to share with us or that is required for the website to function:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Enquiry Details:</strong> Name, phone number, optional email address, selected material category, project type, and any room dimensions or notes you enter when preparing an enquiry.
                  </li>
                  <li>
                    <strong>Cookie Preference Record:</strong> A small local storage entry and essential first-party cookie recording whether you accepted, rejected, or customized optional cookies.
                  </li>
                  <li>
                    <strong>Basic Technical Data:</strong> Standard browser and network request information (such as IP address or browser type) processed temporarily by web hosting infrastructure and external services you interact with.
                  </li>
                </ul>
              </div>
            </section>

            {/* 02 */}
            <section
              id="how-we-use"
              className="scroll-mt-[8.5rem] border-2 border-char-900 bg-white p-6 sm:p-8"
            >
              <p className="spec text-signal-700">02 / Purpose</p>
              <h2 className="mt-2 h-display text-3xl text-char-950 leading-none">
                How We Use Customer Information
              </h2>
              <div className="mt-4 space-y-3 text-sm sm:text-base text-char-700 leading-relaxed">
                <p>Information you provide is used strictly to serve your project enquiries:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Responding to questions about our WPC products, sizes, finishes, and stock availability.</li>
                  <li>Preparing material quotations and project estimates for homes, resorts, offices, or contractor sites.</li>
                  <li>Coordinating showroom visits in Kudlur, Kushalnagar or discussing delivery across Karnataka.</li>
                  <li>Remembering your cookie consent decision on future visits.</li>
                </ul>
                <p className="font-medium text-char-950">
                  We do not sell, rent, or trade your personal contact information to third parties.
                </p>
              </div>
            </section>

            {/* 03 */}
            <section
              id="cookie-usage"
              className="scroll-mt-[8.5rem] border-2 border-char-900 bg-white p-6 sm:p-8"
            >
              <p className="spec text-signal-700">03 / Cookies</p>
              <h2 className="mt-2 h-display text-3xl text-char-950 leading-none">
                Cookie Usage &amp; Categories
              </h2>
              <p className="mt-4 text-sm sm:text-base text-char-700 leading-relaxed">
                Cookies and browser local storage help remember preferences and improve site usability. Non-essential cookies are disabled by default and are not enabled unless you give consent.
              </p>

              <div className="mt-5 overflow-x-auto border-2 border-char-900">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-char-900 text-white font-mono text-xs uppercase tracking-[0.08em]">
                    <tr>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-concrete-200 bg-white text-char-700">
                    <tr>
                      <td className="p-3.5 font-semibold text-char-950 whitespace-nowrap">
                        Essential
                      </td>
                      <td className="p-3.5 whitespace-nowrap font-mono text-xs text-char-900">
                        Always Active
                      </td>
                      <td className="p-3.5">
                        Stores your cookie consent preference (<code className="font-mono text-xs bg-concrete-100 px-1 py-0.5">kshiti_cookie_consent</code>) and supports core website navigation.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-char-950 whitespace-nowrap">
                        Analytics
                      </td>
                      <td className="p-3.5 whitespace-nowrap font-mono text-xs">
                        Optional
                      </td>
                      <td className="p-3.5">
                        Reserved for traffic and page-usage measurement only if enabled by you. No third-party analytics script is currently installed on this site.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-char-950 whitespace-nowrap">
                        Marketing
                      </td>
                      <td className="p-3.5 whitespace-nowrap font-mono text-xs">
                        Optional
                      </td>
                      <td className="p-3.5">
                        Reserved for promotional or campaign measurement only if enabled by you. No marketing or advertising tracker is currently installed on this site.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="btn btn-signal text-xs! py-2.5! px-4!"
                >
                  <Cookie className="size-3.5" aria-hidden="true" />
                  <span>Open Cookie Preferences</span>
                </button>
              </div>
            </section>

            {/* 04 */}
            <section
              id="contact-form"
              className="scroll-mt-[8.5rem] border-2 border-char-900 bg-white p-6 sm:p-8"
            >
              <p className="spec text-signal-700">04 / Enquiries</p>
              <h2 className="mt-2 h-display text-3xl text-char-950 leading-none">
                Contact Form Data Handling
              </h2>
              <div className="mt-4 space-y-3 text-sm sm:text-base text-char-700 leading-relaxed">
                <p>
                  Our Material Enquiry form and Quick Quote modal run directly inside your browser to help format your requirements.
                </p>
                <p>
                  Submitting the form does not silently store your details in a website database. Instead, it displays a summary for your review and provides direct options to copy the text or send it yourself via WhatsApp or your email app. Once you send a message, it is handled directly by our showroom team for quotation and follow-up.
                </p>
              </div>
            </section>

            {/* 05 */}
            <section
              id="data-security"
              className="scroll-mt-[8.5rem] border-2 border-char-900 bg-white p-6 sm:p-8"
            >
              <p className="spec text-signal-700">05 / Security</p>
              <h2 className="mt-2 h-display text-3xl text-char-950 leading-none">
                Data Protection &amp; Security
              </h2>
              <div className="mt-4 flex items-start gap-3 text-sm sm:text-base text-char-700 leading-relaxed">
                <span className="grid size-9 place-items-center bg-char-900 text-signal-500 shrink-0 mt-0.5">
                  <Shield className="size-4" aria-hidden="true" />
                </span>
                <div className="space-y-3">
                  <p>
                    We take practical steps to keep your information minimal and protected: this site collects no payment details, requires no user accounts or passwords, keeps cookie consent decisions local to your browser, and marks preference cookies with <code className="font-mono text-xs bg-concrete-100 px-1.5 py-0.5">SameSite=Lax</code> (and <code className="font-mono text-xs bg-concrete-100 px-1.5 py-0.5">Secure</code> over HTTPS).
                  </p>
                  <p>
                    As with any online communication, no internet transmission can be guaranteed 100% secure. Please avoid sending sensitive financial or government ID numbers through website forms.
                  </p>
                </div>
              </div>
            </section>

            {/* 06 */}
            <section
              id="third-party"
              className="scroll-mt-[8.5rem] border-2 border-char-900 bg-white p-6 sm:p-8"
            >
              <p className="spec text-signal-700">06 / External Services</p>
              <h2 className="mt-2 h-display text-3xl text-char-950 leading-none">
                Third-Party Services
              </h2>
              <div className="mt-4 space-y-3 text-sm sm:text-base text-char-700 leading-relaxed">
                <p>
                  This website interacts only with the following external services to deliver core presentation and customer communication features:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Google Fonts:</strong> Loads the Barlow, Barlow Condensed, and IBM Plex Mono typefaces used in the website design.
                  </li>
                  <li>
                    <strong>Google Maps:</strong> Displays the embedded showroom location map in the Contact section and provides external direction links.
                  </li>
                  <li>
                    <strong>WhatsApp &amp; Email Links:</strong> Opened only when you click a WhatsApp button, call link, or email link to reach our team directly. Those services operate under their own privacy policies.
                  </li>
                </ul>
                <p>
                  If we ever introduce optional analytics or marketing services in the future, they will be configured to load only after you explicitly opt in via the Cookie Preferences control.
                </p>
              </div>
            </section>

            {/* 07 */}
            <section
              id="your-rights"
              className="scroll-mt-[8.5rem] crop border-2 border-char-900 bg-white p-6 sm:p-8"
            >
              <p className="spec text-signal-700">07 / Rights &amp; Contact</p>
              <h2 className="mt-2 h-display text-3xl text-char-950 leading-none">
                Customer Privacy Rights &amp; Contact Information
              </h2>
              <div className="mt-4 space-y-3 text-sm sm:text-base text-char-700 leading-relaxed">
                <p>
                  You can update or withdraw your cookie preferences at any time using the <strong>Cookie Preferences</strong> link in the footer or the button on this page. You may also contact us to ask about, update, or request removal of enquiry details you have previously shared with us via phone, WhatsApp, or email.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t-2 border-char-900 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div className="flex items-start gap-3">
                  <span className="grid size-8 place-items-center bg-char-900 text-signal-500 shrink-0">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-display font-bold uppercase text-char-950">
                      {BUSINESS_CONFIG.legalName}
                    </div>
                    <p className="text-char-600 mt-0.5 leading-relaxed">
                      {BUSINESS_CONFIG.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="grid size-8 place-items-center bg-char-900 text-signal-500 shrink-0">
                      <Phone className="size-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-0.5 font-mono text-xs sm:text-sm tabular-nums">
                      <a
                        href={getTelUrl(BUSINESS_CONFIG.primaryPhone)}
                        className="block text-char-900 hover:text-signal-700"
                      >
                        {BUSINESS_CONFIG.primaryPhone}
                      </a>
                      <a
                        href={getTelUrl(BUSINESS_CONFIG.secondaryPhone)}
                        className="block text-char-900 hover:text-signal-700"
                      >
                        {BUSINESS_CONFIG.secondaryPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="grid size-8 place-items-center bg-char-900 text-signal-500 shrink-0">
                      <Mail className="size-4" aria-hidden="true" />
                    </span>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.email}`}
                      className="font-mono text-xs sm:text-sm text-char-900 hover:text-signal-700 underline underline-offset-4 break-all"
                    >
                      {BUSINESS_CONFIG.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="grid size-8 place-items-center bg-concrete-100 border border-char-900 text-char-900 shrink-0">
                      <Clock className="size-4" aria-hidden="true" />
                    </span>
                    <div className="text-xs text-char-600 space-y-0.5">
                      <div>{BUSINESS_CONFIG.workingHours.weekdays}</div>
                      <div>{BUSINESS_CONFIG.workingHours.sunday}</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBackHome}
                className="btn btn-dark"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Return to Kshiti Enterprises Home</span>
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
