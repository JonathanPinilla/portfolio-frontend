import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  LocaleContext,
  dictionaries,
  readStoredLocale,
  storeLocale,
  type LocaleContextValue,
} from "./LocaleContext";
import type { Locale } from "./types";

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
