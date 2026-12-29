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
  label: string;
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
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
  { id: "projects", label: "My projects" },
  { id: "contact", label: "Contact" },
];

export const skills: Skill[] = [
  { name: "Java", icon: "java" },
  { name: "Go", icon: "go" },
  { name: "Python", icon: "python" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Lua", icon: "lua" },
];

export const processSteps = [
  "Design",
  "Development",
  "Testing",
  "Deployment",
  "Maintenance",
] as const;

export const contact: ContactDetails = {
  email: "jonathan@jonathanpf.dev",
  github: "https://github.com/JonathanPinilla",
  // Update with the full LinkedIn profile URL when available.
  linkedin: "https://www.linkedin.com/in/jonathan-pinilla",
};
