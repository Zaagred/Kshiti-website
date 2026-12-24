import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  CookieConsentPreferences,
  initializeConsentRuntime,
  saveConsentPreferences,
} from '../utils/cookieConsent';

interface CookieConsentContextValue {
  consent: CookieConsentPreferences | null;
  isBannerVisible: boolean;
  isPreferencesOpen: boolean;
  statusMessage: string | null;
  acceptAll: () => void;
  rejectAll: () => void;
  saveCustomPreferences: (selection: { analytics: boolean; marketing: boolean }) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [consent, setConsent] = useState<CookieConsentPreferences | null>(() =>
    typeof window !== 'undefined' ? initializeConsentRuntime() : null
  );
  const [isBannerReady, setIsBannerReady] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    const stored = initializeConsentRuntime();
    setConsent(stored);

    // Subtle delay so the first paint completes cleanly before showing the banner
    const timer = window.setTimeout(() => {
      setIsBannerReady(true);
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => {
      setStatusMessage(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const commitPreferences = useCallback(
    (selection: { analytics: boolean; marketing: boolean }, message: string) => {
      const saved = saveConsentPreferences(selection);
      setConsent(saved);
      setIsPreferencesOpen(false);
      setStatusMessage(message);
    },
    []
  );

  const acceptAll = useCallback(() => {
    commitPreferences({ analytics: true, marketing: true }, 'All cookie preferences accepted.');
  }, [commitPreferences]);

  const rejectAll = useCallback(() => {
    commitPreferences(
      { analytics: false, marketing: false },
      'Optional cookies disabled. Essential cookies remain active.'
    );
  }, [commitPreferences]);

  const saveCustomPreferences = useCallback(
    (selection: { analytics: boolean; marketing: boolean }) => {
      commitPreferences(selection, 'Your cookie preferences have been saved.');
    },
    [commitPreferences]
  );

  const openPreferences = useCallback(() => {
    setIsPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setIsPreferencesOpen(false);
  }, []);

  const isBannerVisible = isBannerReady && consent === null && !isPreferencesOpen;

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        isBannerVisible,
        isPreferencesOpen,
        statusMessage,
        acceptAll,
        rejectAll,
        saveCustomPreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used inside CookieConsentProvider');
  }
  return ctx;
}
