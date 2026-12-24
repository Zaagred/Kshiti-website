import React from 'react';
import { Cookie, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import { useCookieConsent } from '../context/CookieConsentContext';

interface CookieConsentBannerProps {
  onOpenPrivacyPolicy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  onOpenPrivacyPolicy,
}) => {
  const {
    isBannerVisible,
    statusMessage,
    acceptAll,
    rejectAll,
    openPreferences,
  } = useCookieConsent();

  return (
    <>
      {isBannerVisible && (
        <aside
          aria-label="Cookie consent"
          role="region"
          className="cookie-banner-enter fixed z-50 left-3 right-3 bottom-[4.5rem] sm:left-6 sm:right-auto sm:bottom-6 sm:w-[calc(100%-3rem)] sm:max-w-[34rem] bg-char-950 text-white border-2 border-char-900 border-t-4 border-t-signal-500 shadow-2xl"
        >
          <div className="p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="grid size-9 place-items-center bg-signal-500 text-white shrink-0 mt-0.5">
                <Cookie className="size-4" aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <p className="spec text-signal-400">Cookie &amp; Privacy Notice</p>
                <p className="mt-1.5 text-sm text-concrete-200 leading-relaxed">
                  We value your privacy. We use cookies to improve your browsing experience, understand website traffic and enhance our services.{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacyPolicy}
                    className="text-white underline underline-offset-4 hover:text-signal-400 transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/15 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={acceptAll}
                className="btn btn-signal flex-1 sm:flex-none text-xs! py-2.5! px-4!"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={rejectAll}
                className="btn btn-ghost-light flex-1 sm:flex-none text-xs! py-2.5! px-4!"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={openPreferences}
                className="btn btn-dark border-white/30! w-full sm:w-auto sm:ml-auto text-xs! py-2.5! px-3.5!"
              >
                <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                <span>Customize</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="cookie-toast-enter fixed z-50 left-3 right-3 bottom-[4.5rem] sm:left-6 sm:right-auto sm:bottom-6 sm:max-w-md bg-char-950 text-white border-2 border-char-800 border-l-4 border-l-signal-500 px-4 py-3 shadow-xl flex items-center gap-2.5"
        >
          <CheckCircle2 className="size-4 text-signal-400 shrink-0" aria-hidden="true" />
          <span className="text-xs sm:text-sm text-concrete-100">{statusMessage}</span>
        </div>
      )}
    </>
  );
};
