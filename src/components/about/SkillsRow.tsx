import { skills } from "../../content/portfolio";
import { useLocale } from "../../i18n/LocaleContext";
import SkillIcon from "../ui/SkillIcons";
import "./SkillsRow.css";

const SkillsRow = () => {
  const { t } = useLocale();

  return (
    <ul className="skills-row" aria-label={t.about.skillsLabel}>
      {skills.map((skill) => (
        <li key={skill.name} className="skills-row__item">
          <span className="skills-row__icon">
            <SkillIcon name={skill.icon} />
          </span>
          <span className="skills-row__name">{skill.name}</span>
          <span className="skills-row__dot" aria-hidden="true">
            ·
          </span>
        </li>
      ))}
    </ul>
  );
};

export default SkillsRow;
