import { useLocale } from "../i18n/LocaleContext";
import { localeNames, locales } from "../i18n/types";
import "./LanguageToggle.css";

/**
 * Segmented "EN | ES" control that reuses the header button styles, so the
 * active locale is highlighted exactly like the active navigation item.
 */
const LanguageToggle = () => {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className="language-toggle" role="group" aria-label={t.language.label}>
      {locales.map((code) => {
        const isActive = code === locale;
        const className = [
          "header-button",
          "language-toggle__option",
          isActive ? "header-button--active" : null,
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <button
            key={code}
            type="button"
            lang={code}
            className={className}
            aria-pressed={isActive}
            aria-label={localeNames[code]}
            title={localeNames[code]}
            onClick={() => setLocale(code)}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
