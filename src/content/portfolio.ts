import type { LocalizedText } from "../i18n/types";

export type SectionId = "home" | "about" | "projects" | "contact";

export type SkillIconName =
  | "java"
  | "go"
  | "python"
  | "javascript"
  | "typescript"
  | "lua";

export interface NavItem {
  id: SectionId;
  label: LocalizedText;
}

export interface Skill {
  name: string;
  icon: SkillIconName;
}

export interface ContactDetails {
  email: string;
  github: string;
  linkedin: string;
}

export const navItems: NavItem[] = [
  { id: "home", label: { en: "Home", es: "Inicio" } },
  { id: "about", label: { en: "About me", es: "Sobre mí" } },
  { id: "projects", label: { en: "My projects", es: "Mis proyectos" } },
  { id: "contact", label: { en: "Contact", es: "Contacto" } },
];

export const skills: Skill[] = [
  { name: "Java", icon: "java" },
  { name: "Go", icon: "go" },
  { name: "Python", icon: "python" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Lua", icon: "lua" },
];

/**
 * The diagram labels are part of the terminal-styled theme and stay in
 * English in every locale. They follow the real order of work on each
 * application, and the diagram's closing arrow loops back from the last
 * step to the first (Maintenance → Requirements) as a feedback loop.
 */
export const processSteps = [
  "Requirements",
  "Design",
  "Development",
  "Testing",
  "Deployment",
  "Maintenance",
] as const;

export const contact: ContactDetails = {
  email: "jonathan@jonathanpf.dev",
  github: "https://github.com/JonathanPinilla",
  linkedin: "https://www.linkedin.com/in/jonathan-pinilla-3051261b5/",
};
