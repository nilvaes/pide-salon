import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

/**
 * Stores the visitor's consent for external services (currently only Google Maps).
 * The choice itself is kept in localStorage, which is allowed without consent
 * (§ 25 Abs. 2 Nr. 2 TDDDG – strictly necessary to remember the decision).
 */
export type Consent = { maps: boolean };

const STORAGE_KEY = 'bosporus-consent-v1';

function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Consent>;
    return { maps: parsed.maps === true };
  } catch {
    return null;
  }
}

type ConsentContextValue = {
  /** null = the visitor has not decided yet */
  consent: Consent | null;
  setConsent: (consent: Consent) => void;
  /** whether the banner is visible */
  bannerOpen: boolean;
  openSettings: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsentState] = useState<Consent | null>(readConsent);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const setConsent = useCallback((next: Consent) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, date: new Date().toISOString() }));
    } catch {
      /* storage unavailable (private mode) – keep the choice for this visit only */
    }
    setConsentState(next);
    setSettingsOpen(false);
  }, []);

  const openSettings = useCallback(() => setSettingsOpen(true), []);

  return (
    <ConsentContext.Provider
      value={{ consent, setConsent, bannerOpen: consent === null || settingsOpen, openSettings }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- same pattern as LanguageContext
export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error('useConsent must be used within ConsentProvider');
  return ctx;
}
