/**
 * English copy (the default locale).
 *
 * This object defines the shape every locale must follow: other locales are
 * typed as `Dictionary`, so TypeScript reports any missing or extra key.
 *
 * Wrap a term in `**...**` to highlight it in the accent color (rendered by
 * `HighlightedText`).
 *
 * Terminal-styled titles such as `_About me`, `[STACK]` or `monitoring: enabled`
 * are part of the site's theme and are intentionally not translated, so they
 * do not appear here.
 */
export const en = {
  nav: {
    label: "Primary navigation",
  },
  language: {
    label: "Language",
  },
  home: {
    title: "I'm Jonathan Pinilla",
    socialsLabel: "Social profiles",
    viewProjects: "View projects",
    intro:
      "I have over 3 years of experience building software. I focus on clear code, good technical decisions and constantly learning.",
  },
  about: {
    profile:
      "I'm Jonathan Pinilla, Software Engineer at **Mercado Libre** since January 2024, with over 3 years of experience in IT working on production environments and constantly evolving systems.",
    goToSkills: "Go to skills",
    skillsLabel: "Technologies",
    stack:
      "At Mercado Libre I am responsible for the full lifecycle of each application — from validating requirements with stakeholders to designing, developing, testing, deploying and maintaining it in production. My core stack is **Java** and **Spring Boot** (WebFlux, MongoDB, RabbitMQ), with **Angular** on the frontend and **Rust** for personal projects. This year I have also led some of the team's main initiatives from the technical side.",
    processLabel:
      "Software development lifecycle: Requirements, Design, Development, Testing, Deployment and Maintenance",
    observability:
      "I own monitoring and the health of the applications running in production. I review metrics, logs and alerts to keep services stable, and use what I find to spot opportunities for continuous improvement.",
    ai: "I integrate AI tools throughout the development workflow, including agentic IDEs, to improve productivity, code quality and technical decision-making.",
    arch: "· TDD · DDD · design patterns · microservices · relational and non-relational databases",
  },
  projects: {
    listLabel: "Featured projects",
    viewRepository: "View repository",
    viewDemo: "View demo",
    technologiesLabel: (project: string) => `Technologies used in ${project}`,
  },
  contact: {
    sendEmail: "Send email",
    prompt: "Shall we work together?",
    text: "I'm open to new challenges, collaborations and opportunities. Write to me at",
    reply: "and I'll get back to you as soon as possible.",
  },
};

export type Dictionary = typeof en;
