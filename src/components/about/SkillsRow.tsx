import { skills } from "../../content/portfolio";
import SkillIcon from "../ui/SkillIcons";
import "./SkillsRow.css";

const SkillsRow = () => {
  return (
    <ul className="skills-row" aria-label="Technologies">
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
