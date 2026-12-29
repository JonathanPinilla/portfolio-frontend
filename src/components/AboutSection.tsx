import SectionHeading from "./ui/SectionHeading";
import SkillsRow from "./about/SkillsRow";
import ProcessDiagram from "./about/ProcessDiagram";
import { ArrowDownIcon } from "./ui/Icons";
import "./AboutSection.css";

const AboutSection = () => {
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
              Soy Jonathan Pinilla, Software Engineer en{" "}
              <span className="text-accent">Mercado Libre</span> desde enero
              del 2024, con más de 3 años de experiencia en el área de IT
              trabajando en entornos productivos y sistemas en evolución
              constante.
            </p>
          </div>

          <a
            className="about__scroll-cue"
            href="#skills"
            aria-label="Ir a habilidades"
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
            <h3 className="about__label">[STACK] Java / Spring Boot</h3>
            <p className="about__text">
              Trabajo principalmente con{" "}
              <span className="text-accent">Java</span> y{" "}
              <span className="text-accent">Spring Boot</span>, participando
              en todo el ciclo de vida del software. Tomo decisiones técnicas
              orientadas a escalabilidad, mantenibilidad y performance.
            </p>
          </div>
          <ProcessDiagram />
        </div>

        <div className="about__observability glass-panel">
          <p className="about__status">
            status: production
            <br />
            observability: enabled
          </p>
          <p className="about__text">
            Me encargo del monitoreo y la salud de las aplicaciones, analizando
            métricas, logs y alertas para garantizar estabilidad operativa y
            detectar oportunidades de mejora continua.
          </p>
        </div>

        <div className="about__principles">
          <article className="about__principle">
            <h3 className="about__label">[AI] Integrated</h3>
            <p className="about__text">
              Integro herramientas de Inteligencia Artificial a lo largo del
              flujo de desarrollo, incluyendo IDEs agénticos, para optimizar
              productividad, calidad de código y toma de decisiones técnicas.
            </p>
          </article>

          <article className="about__principle">
            <h3 className="about__label">[ARCH]</h3>
            <p className="about__text">
              · TDD · DDD · patrones de diseño · microservicios · bases de
              datos relacionales y no relacionales
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
