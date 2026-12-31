import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { en, type Dictionary } from "./en";
import { es } from "./es";
import { LocaleContext, type LocaleContextValue } from "./LocaleContext";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./types";

const STORAGE_KEY = "portfolio-locale";

const dictionaries: Record<Locale, Dictionary> = { en, es };

/** Reads the saved locale, falling back to the default when none is valid. */
const readStoredLocale = (): Locale => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    return isLocale(stored) ? stored : DEFAULT_LOCALE;
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
    return DEFAULT_LOCALE;
  }
};

const storeLocale = (locale: Locale) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Persisting the choice is a nicety; switching still works without it.
  }
};

interface LocaleProviderProps {
  children: ReactNode;
}

/**
 * Provides the active locale and its copy to the app.
 *
 * English is the default. A visitor's choice is saved in local storage, so it
 * is remembered on return visits.
 */
const LocaleProvider = ({ children }: LocaleProviderProps) => {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    storeLocale(nextLocale);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t: dictionaries[locale] }),
    [locale, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
};

export default LocaleProvider;
