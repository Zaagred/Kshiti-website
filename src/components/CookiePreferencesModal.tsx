import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, BarChart3, Megaphone, Lock } from 'lucide-react';
import { useCookieConsent } from '../context/CookieConsentContext';

interface CookiePreferencesModalProps {
  onOpenPrivacyPolicy: () => void;
}

export const CookiePreferencesModal: React.FC<CookiePreferencesModalProps> = ({
  onOpenPrivacyPolicy,
}) => {
  const {
    consent,
    isPreferencesOpen,
    acceptAll,
    rejectAll,
    saveCustomPreferences,
    closePreferences,
  } = useCookieConsent();

  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    setAnalyticsEnabled(Boolean(consent?.analytics));
    setMarketingEnabled(Boolean(consent?.marketing));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePreferences();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPreferencesOpen, consent, closePreferences]);

  if (!isPreferencesOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-char-950/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
      onClick={closePreferences}
    >
      <div
        className="cookie-modal-enter crop bg-white border-2 border-char-900 w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b-2 border-char-900 flex items-start justify-between gap-4 bg-concrete-50">
          <div>
            <p className="spec text-signal-700">Privacy Controls</p>
            <h2
              id="cookie-preferences-title"
              className="mt-1 h-display text-3xl text-char-950 leading-none"
            >
              Cookie Preferences
            </h2>
            <p className="mt-2 text-sm text-char-600 leading-relaxed">
              Manage which optional cookies you allow on the Kshiti Enterprises website. Non-essential cookies remain disabled until you choose to enable them.
            </p>
          </div>
          <button
            type="button"
            onClick={closePreferences}
            className="grid size-9 place-items-center border-2 border-char-900 bg-white text-char-900 hover:bg-char-900 hover:text-white transition-colors shrink-0 cursor-pointer"
            aria-label="Close cookie preferences"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Category List */}
        <div className="overflow-y-auto divide-y-2 divide-concrete-200 p-5 sm:p-6 space-y-0">
          {/* Essential Cookies */}
          <div className="pb-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="grid size-9 place-items-center bg-char-900 text-signal-500 shrink-0 mt-0.5">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-char-950 leading-none">
                    Essential Cookies
                  </h3>
                  <p className="mt-1.5 text-sm text-char-600 leading-relaxed">
                    Required for core website functionality and remembering your cookie consent choices across visits. These cannot be disabled.
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 shrink-0 border-2 border-char-900 bg-concrete-100 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-char-900">
                <Lock className="size-3 text-signal-600" aria-hidden="true" />
                <span>Always On</span>
              </span>
            </div>
          </div>

          {/* Analytics Cookies */}
          <div className="py-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="grid size-9 place-items-center bg-concrete-100 border border-char-900 text-char-900 shrink-0 mt-0.5">
                  <BarChart3 className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-char-950 leading-none">
                    Analytics Cookies
                  </h3>
                  <p className="mt-1.5 text-sm text-char-600 leading-relaxed">
                    Help us understand website traffic and which WPC profiles visitors explore most, so we can improve browsing experience. Currently no analytics tracker is active on this site.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={analyticsEnabled}
                aria-label="Toggle Analytics Cookies"
                onClick={() => setAnalyticsEnabled((prev) => !prev)}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center border-2 transition-colors cursor-pointer ${
                  analyticsEnabled
                    ? 'border-signal-500 bg-signal-500'
                    : 'border-char-900 bg-concrete-200'
                }`}
              >
                <span
                  className={`inline-block size-4 bg-white border border-char-900/20 transition-transform ${
                    analyticsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Marketing Cookies */}
          <div className="pt-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="grid size-9 place-items-center bg-concrete-100 border border-char-900 text-char-900 shrink-0 mt-0.5">
                  <Megaphone className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-char-950 leading-none">
                    Marketing Cookies
                  </h3>
                  <p className="mt-1.5 text-sm text-char-600 leading-relaxed">
                    Would be used to support relevant product updates or campaign measurement if enabled in the future. Currently no marketing or advertising tracker is active on this site.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={marketingEnabled}
                aria-label="Toggle Marketing Cookies"
                onClick={() => setMarketingEnabled((prev) => !prev)}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center border-2 transition-colors cursor-pointer ${
                  marketingEnabled
                    ? 'border-signal-500 bg-signal-500'
                    : 'border-char-900 bg-concrete-200'
                }`}
              >
                <span
                  className={`inline-block size-4 bg-white border border-char-900/20 transition-transform ${
                    marketingEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 border-t-2 border-char-900 bg-concrete-50 space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                saveCustomPreferences({
                  analytics: analyticsEnabled,
                  marketing: marketingEnabled,
                })
              }
              className="btn btn-signal flex-1 text-xs! py-2.5! px-4!"
            >
              Save Preferences
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="btn btn-dark text-xs! py-2.5! px-4!"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={rejectAll}
              className="btn btn-ghost text-xs! py-2.5! px-4!"
            >
              Reject All
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-char-600">
            <span>
              {consent
                ? `Saved choice: ${new Date(consent.updatedAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}`
                : 'No preference saved yet'}
            </span>
            <button
              type="button"
              onClick={() => {
                closePreferences();
                onOpenPrivacyPolicy();
              }}
              className="font-mono uppercase tracking-[0.08em] text-signal-700 hover:underline cursor-pointer"
            >
              Read Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
