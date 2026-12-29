import { useEffect, useState } from "react";
import { navItems } from "../content/portfolio";
import type { SectionId } from "../content/portfolio";
import { useLocale } from "../i18n/LocaleContext";
import HeaderButton from "./HeaderButton";
import LanguageToggle from "./LanguageToggle";
import "./Header.css";

const Header = () => {
  const { locale, t } = useLocale();
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id as SectionId);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <nav aria-label={t.nav.label}>
        {navItems.map((item) => (
          <HeaderButton
            key={item.id}
            text={item.label[locale]}
            href={`#${item.id}`}
            active={activeSection === item.id}
          />
        ))}
      </nav>
      <LanguageToggle />
    </header>
  );
};

export default Header;
