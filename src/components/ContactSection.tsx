import { contact } from "../content/portfolio";
import Terminal from "./terminal/Terminal";
import SectionHeading from "./ui/SectionHeading";
import { ArrowDownIcon } from "./ui/Icons";
import "./ContactSection.css";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <div
        className="ambient-glow ambient-glow--green contact__glow contact__glow--left"
        aria-hidden="true"
      />
      <div
        className="ambient-glow ambient-glow--pink contact__glow contact__glow--right"
        aria-hidden="true"
      />

      <div className="section__inner contact__inner">
        <SectionHeading id="contact-title" align="center" size="md">
          _Contact
        </SectionHeading>

        <div className="contact__terminal">
          <Terminal
            title="jonathanpf.dev"
            footer={
              <div className="contact__actions">
                <a
                  className="terminal__action"
                  href={`mailto:${contact.email}`}
                >
                  Enviar correo
                  <ArrowDownIcon className="icon--right" />
                </a>
                <a
                  className="terminal__action"
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <ArrowDownIcon className="icon--right" />
                </a>
                <a
                  className="terminal__action"
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <ArrowDownIcon className="icon--right" />
                </a>
              </div>
            }
          >
            <p className="terminal__code">&gt; ¿Trabajamos juntos?</p>
            <p className="contact__text">
              Estoy abierto a nuevos retos, colaboraciones y oportunidades.
              Escríbeme a{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a> y te
              responderé lo antes posible.
            </p>
          </Terminal>
        </div>

        <footer className="contact__footer">
          <span>© {new Date().getFullYear()} Jonathan Pinilla</span>
          <span>_jonathanpf.dev</span>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
