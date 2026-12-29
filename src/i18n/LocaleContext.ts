import { createContext, useContext } from "react";
import { en, type Dictionary } from "./en";
import { es } from "./es";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./types";

const STORAGE_KEY = "portfolio-locale";

export const dictionaries: Record<Locale, Dictionary> = { en, es };

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Copy for the current locale. */
  t: Dictionary;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);

/** Reads the saved locale, falling back to the default when none is valid. */
export const readStoredLocale = (): Locale => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    return isLocale(stored) ? stored : DEFAULT_LOCALE;
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
    return DEFAULT_LOCALE;
  }
};

export const storeLocale = (locale: Locale) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Persisting the choice is a nicety; switching still works without it.
  }
};

export const useLocale = (): LocaleContextValue => {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }

  return context;
};
