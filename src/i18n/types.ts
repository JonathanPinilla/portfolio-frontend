/** Locales the site is available in. The first one is the default. */
export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Each locale names itself in its own language, so these never change. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

/**
 * A piece of content that exists in every locale, e.g.
 * `{ en: "View demo", es: "Ver demo" }`.
 */
export type LocalizedText = Record<Locale, string>;
