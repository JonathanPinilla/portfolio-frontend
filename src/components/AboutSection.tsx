import { useLocale } from "../i18n/LocaleContext";
import SectionHeading from "./ui/SectionHeading";
import HighlightedText from "./ui/HighlightedText";
import SkillsRow from "./about/SkillsRow";
import ProcessDiagram from "./about/ProcessDiagram";
import { ArrowDownIcon } from "./ui/Icons";
import "./AboutSection.css";

const AboutSection = () => {
  const { t } = useLocale();

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div
        className="ambient-glow ambient-glow--green about__glow about__glow--top"
        aria-hidden="true"
      />
      <div
        className="ambient-glow ambient-glow--pink about__glow about__glow--middle"
        aria-hidden="true"
      />
      <div
        className="ambient-glow ambient-glow--green about__glow about__glow--bottom"
        aria-hidden="true"
      />

      <div className="section__inner about__inner">
        <div className="about__intro">
          <SectionHeading id="about-title">_About me</SectionHeading>

          <div className="about__profile">
            <p className="about__command">$ profile --role</p>
            <p className="about__text">
              <HighlightedText text={t.about.profile} />
            </p>
          </div>

          <a
            className="about__scroll-cue"
            href="#skills"
            aria-label={t.about.goToSkills}
          >
            <ArrowDownIcon />
          </a>
        </div>

        <div id="skills" className="about__skills">
          <SectionHeading as="h3" align="center" size="md">
            _Skills
          </SectionHeading>
          <SkillsRow />
        </div>

        <div className="about__stack">
          <div className="about__stack-copy">
            <h3 className="about__label">
              [STACK] Java / Spring Boot · Angular · Rust
            </h3>
            <p className="about__text">
              <HighlightedText text={t.about.stack} />
            </p>
          </div>
          <ProcessDiagram />
        </div>

        <div className="about__observability glass-panel">
          <p className="about__status">
            $ ops --health
            <br />
            monitoring: enabled
            <br />
            metrics: tracked
            <br />
            logs: streaming
            <br />
            alerts: configured
          </p>
          <p className="about__text">{t.about.observability}</p>
        </div>

        <div className="about__principles">
          <article className="about__principle">
            <h3 className="about__label">[AI] Integrated</h3>
            <p className="about__text">{t.about.ai}</p>
          </article>

          <article className="about__principle">
            <h3 className="about__label">[ARCH]</h3>
            <p className="about__text">{t.about.arch}</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
