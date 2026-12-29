import type { Dictionary } from "./en";

/** Spanish copy. Keys mirror `en`; TypeScript flags any mismatch. */
export const es: Dictionary = {
  nav: {
    label: "Navegación principal",
  },
  language: {
    label: "Idioma",
  },
  home: {
    title: "Soy Jonathan Pinilla",
    socialsLabel: "Redes sociales",
    viewProjects: "Ver proyectos",
    intro:
      "Tengo más de 3 años de experiencia construyendo software. Me enfoco en código claro, buenas decisiones técnicas y aprender constantemente.",
  },
  about: {
    profile:
      "Soy Jonathan Pinilla, Software Engineer en **Mercado Libre** desde enero del 2024, con más de 3 años de experiencia en el área de IT trabajando en entornos productivos y sistemas en evolución constante.",
    goToSkills: "Ir a habilidades",
    skillsLabel: "Tecnologías",
    stack:
      "En Mercado Libre soy responsable del ciclo completo de cada aplicación: desde validar los requerimientos con los stakeholders hasta diseñarla, desarrollarla, probarla, desplegarla y mantenerla en producción. Mi stack principal es **Java** y **Spring Boot** (WebFlux, MongoDB, RabbitMQ), con **Angular** en el frontend y **Rust** para proyectos personales. Este año también he liderado técnicamente algunas de las principales iniciativas del equipo.",
    processLabel:
      "Ciclo de vida del desarrollo de software: Requirements, Design, Development, Testing, Deployment y Maintenance",
    observability:
      "Soy responsable del monitoreo y de la salud de las aplicaciones en producción. Reviso métricas, logs y alertas para mantener los servicios estables, y uso lo que encuentro para detectar oportunidades de mejora continua.",
    ai: "Integro herramientas de Inteligencia Artificial a lo largo del flujo de desarrollo, incluyendo IDEs agénticos, para optimizar productividad, calidad de código y toma de decisiones técnicas.",
    arch: "· TDD · DDD · patrones de diseño · microservicios · bases de datos relacionales y no relacionales",
  },
  projects: {
    listLabel: "Proyectos destacados",
    viewRepository: "Ver repositorio",
    viewDemo: "Ver demo",
    technologiesLabel: (project: string) => `Tecnologías de ${project}`,
  },
  contact: {
    sendEmail: "Enviar correo",
    prompt: "¿Trabajamos juntos?",
    text: "Estoy abierto a nuevos retos, colaboraciones y oportunidades. Escríbeme a",
    reply: "y te responderé lo antes posible.",
  },
};
