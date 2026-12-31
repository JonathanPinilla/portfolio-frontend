import { contact } from "../content/portfolio";
import { useLocale } from "../i18n/LocaleContext";
import Terminal from "./terminal/Terminal";
import SectionHeading from "./ui/SectionHeading";
import { ArrowDownIcon } from "./ui/Icons";
import "./ContactSection.css";

const ContactSection = () => {
  const { t } = useLocale();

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
                  {t.contact.sendEmail}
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
            <p className="terminal__code">&gt; {t.contact.prompt}</p>
            <p className="contact__text body-text">
              {t.contact.text}{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>{" "}
              {t.contact.reply}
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
