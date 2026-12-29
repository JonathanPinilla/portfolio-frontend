import { contact } from "../content/portfolio";
import Terminal from "./terminal/Terminal";
import { ArrowDownIcon, GitHubIcon, LinkedInIcon } from "./ui/Icons";
import "./HomeSection.css";

const HomeSection = () => {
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
            Soy Jonathan Pinilla
          </h1>
          <p className="home__role">_Software Engineer</p>
          <ul className="home__socials" aria-label="Social profiles">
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
              <a className="terminal__action" href="#projects">
                Ver proyectos
                <ArrowDownIcon className="icon--right" />
              </a>
            }
          >
            <p className="terminal__code">
              &gt; Tengo más de 3 años de experiencia construyendo software.
              Me enfoco en código claro, buenas decisiones técnicas y aprender
              constantemente.{" "}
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
