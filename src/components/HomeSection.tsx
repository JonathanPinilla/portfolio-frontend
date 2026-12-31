import { contact } from "../content/portfolio";
import { useLocale } from "../i18n/LocaleContext";
import Link from "../router/Link";
import { sectionPaths } from "../router/paths";
import Terminal from "./terminal/Terminal";
import { ArrowDownIcon, GitHubIcon, LinkedInIcon } from "./ui/Icons";
import "./HomeSection.css";

const HomeSection = () => {
  const { t } = useLocale();

  return (
    <section id="home" className="section home" aria-labelledby="home-title">
      <div
        className="ambient-glow ambient-glow--pink home__glow home__glow--pink"
        aria-hidden="true"
      />
      <div
        className="ambient-glow ambient-glow--green home__glow home__glow--green"
        aria-hidden="true"
      />

      <div className="section__inner home__inner">
        <div className="home__intro">
          <h1 id="home-title" className="home__title">
            {t.home.title}
          </h1>
          <p className="home__role">_Software Engineer</p>
          <ul className="home__socials" aria-label={t.home.socialsLabel}>
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </li>
          </ul>
        </div>

        <div className="home__terminal">
          <Terminal
            title="jonathanpf.dev"
            footer={
              <Link className="terminal__action" to={sectionPaths.projects}>
                {t.home.viewProjects}
                <ArrowDownIcon className="icon--right" />
              </Link>
            }
          >
            <p className="terminal__code">
              &gt; {t.home.intro}{" "}
              <span className="terminal__cursor" aria-hidden="true">
                |
              </span>
            </p>
          </Terminal>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
