import { navItems } from "../content/portfolio";
import { useLocale } from "../i18n/LocaleContext";
import { sectionPaths } from "../router/paths";
import { useRouter } from "../router/RouterContext";
import HeaderButton from "./HeaderButton";
import LanguageToggle from "./LanguageToggle";
import "./Header.css";

const Header = () => {
  const { locale, t } = useLocale();
  const { section } = useRouter();

  return (
    <header className="site-header">
      <nav aria-label={t.nav.label}>
        {navItems.map((item) => (
          <HeaderButton
            key={item.id}
            text={item.label[locale]}
            to={sectionPaths[item.id]}
            active={section === item.id}
          />
        ))}
      </nav>
      <LanguageToggle />
    </header>
  );
};

export default Header;
