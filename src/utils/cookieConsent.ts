export type OptionalCookieCategory = 'analytics' | 'marketing';

export interface CookieConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  decided: boolean;
  updatedAt: string;
  version: number;
}

export interface ConsentScriptEntry {
  id: string;
  category: OptionalCookieCategory;
  src?: string;
  attrs?: Record<string, string>;
  onAllow?: () => void;
  onRevoke?: () => void;
}

export const CONSENT_STORAGE_KEY = 'kshiti_cookie_consent_v1';
export const CONSENT_COOKIE_NAME = 'kshiti_cookie_consent';
export const CONSENT_VERSION = 1;
export const CONSENT_EVENT_NAME = 'kshiti:consent-updated';

const registeredScripts = new Map<string, ConsentScriptEntry>();
const loadedScriptIds = new Set<string>();

declare global {
  interface Window {
    kshitiConsent?: {
      getPreferences: () => CookieConsentPreferences | null;
      hasConsent: (category: 'essential' | OptionalCookieCategory) => boolean;
      registerScript: (entry: ConsentScriptEntry) => void;
    };
  }
}

function isValidPreferences(value: unknown): value is CookieConsentPreferences {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    candidate.version === CONSENT_VERSION &&
    candidate.essential === true &&
    candidate.decided === true &&
    typeof candidate.analytics === 'boolean' &&
    typeof candidate.marketing === 'boolean' &&
    typeof candidate.updatedAt === 'string'
  );
}

function readConsentCookie(): CookieConsentPreferences | null {
  if (typeof document === 'undefined') return null;
  try {
    const prefix = `${CONSENT_COOKIE_NAME}=`;
    const cookie = document.cookie
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(prefix));
    if (!cookie) return null;
    const raw = decodeURIComponent(cookie.slice(prefix.length));
    const parsed = JSON.parse(raw);
    return isValidPreferences(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeConsentCookie(prefs: CookieConsentPreferences): void {
  if (typeof document === 'undefined') return;
  try {
    const maxAgeSeconds = 60 * 60 * 24 * 365; // 1 year
    const secureFlag =
      typeof window !== 'undefined' && window.location.protocol === 'https:'
        ? '; Secure'
        : '';
    const value = encodeURIComponent(JSON.stringify(prefs));
    document.cookie = `${CONSENT_COOKIE_NAME}=${value}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie write failures in restricted contexts
  }
}

function deleteMatchingCookies(prefixes: string[]): void {
  if (typeof document === 'undefined' || !document.cookie) return;
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  const allCookies = document.cookie.split(';').map((part) => part.trim().split('=')[0]);

  for (const name of allCookies) {
    if (!name || name === CONSENT_COOKIE_NAME) continue;
    const shouldClear = prefixes.some((prefix) => name === prefix || name.startsWith(prefix));
    if (!shouldClear) continue;

    document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
    if (host) {
      document.cookie = `${name}=; Path=/; Domain=${host}; Max-Age=0; SameSite=Lax`;
    }
  }
}

export function getStoredConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidPreferences(parsed)) {
        return parsed;
      }
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    }
  } catch {
    // Fall back to cookie storage if localStorage is unavailable
  }

  return readConsentCookie();
}

export function hasCategoryConsent(category: 'essential' | OptionalCookieCategory): boolean {
  if (category === 'essential') return true;
  const stored = getStoredConsent();
  if (!stored) return false;
  return Boolean(stored[category]);
}

function loadEntry(entry: ConsentScriptEntry): void {
  if (loadedScriptIds.has(entry.id) || typeof document === 'undefined') return;

  if (entry.src) {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-consent-id="${entry.id}"]`
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = entry.src;
      script.async = true;
      script.dataset.consentId = entry.id;
      script.dataset.consentCategory = entry.category;
      if (entry.attrs) {
        Object.entries(entry.attrs).forEach(([key, val]) => {
          script.setAttribute(key, val);
        });
      }
      document.head.appendChild(script);
    }
  }

  loadedScriptIds.add(entry.id);
  entry.onAllow?.();
}

function revokeEntry(entry: ConsentScriptEntry): void {
  if (typeof document !== 'undefined') {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-consent-id="${entry.id}"]`
    );
    if (existing) {
      existing.remove();
    }
  }

  if (loadedScriptIds.has(entry.id)) {
    loadedScriptIds.delete(entry.id);
    entry.onRevoke?.();
  }
}

export function applyConsentPreferences(prefs: CookieConsentPreferences | null): void {
  const allowAnalytics = Boolean(prefs?.analytics);
  const allowMarketing = Boolean(prefs?.marketing);

  if (!allowAnalytics) {
    deleteMatchingCookies(['_ga', '_gid', '_gat', '_hj']);
  }

  if (!allowMarketing) {
    deleteMatchingCookies(['_fbp', '_fbc', '_gcl_']);
  }

  registeredScripts.forEach((entry) => {
    const allowed = entry.category === 'analytics' ? allowAnalytics : allowMarketing;
    if (allowed) {
      loadEntry(entry);
    } else {
      revokeEntry(entry);
    }
  });
}

export function registerConsentScript(entry: ConsentScriptEntry): void {
  registeredScripts.set(entry.id, entry);
  if (hasCategoryConsent(entry.category)) {
    loadEntry(entry);
  }
}

export function saveConsentPreferences(selection: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsentPreferences {
  const record: CookieConsentPreferences = {
    essential: true,
    analytics: Boolean(selection.analytics),
    marketing: Boolean(selection.marketing),
    decided: true,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write failures in private browsing restrictions
    }
  }

  writeConsentCookie(record);
  applyConsentPreferences(record);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME, { detail: record }));
  }

  return record;
}

export function initializeConsentRuntime(): CookieConsentPreferences | null {
  const stored = getStoredConsent();

  if (typeof window !== 'undefined') {
    window.kshitiConsent = {
      getPreferences: getStoredConsent,
      hasConsent: hasCategoryConsent,
      registerScript: registerConsentScript,
    };
  }

  // Strictly block non-essential scripts until explicit consent exists
  applyConsentPreferences(stored);
  return stored;
}
