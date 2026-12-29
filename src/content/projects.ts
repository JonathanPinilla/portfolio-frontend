/**
 * Projects shown in the "My projects" section, in display order.
 *
 * To change the showcase, edit this file:
 * - Add a project: append an entry to `showcaseProjects`.
 * - Remove a project: delete its entry.
 * - Reorder: move entries up or down.
 *
 * The list is kept in code on purpose. Fetching it from the GitHub API in the
 * browser breaks for visitors once GitHub's unauthenticated rate limit
 * (60 requests per hour per IP) is reached.
 */

export interface RepositoryLink {
  /** Short label shown on the link. */
  label: string;
  url: string;
}

export interface Project {
  /** Short unique identifier, also shown in the terminal title. */
  id: string;
  /** Title shown on the card. */
  title: string;
  /** One or two sentences describing the project. */
  description: string;
  /** Link to the main source repository. */
  repoUrl: string;
  /** Other repositories that belong to the same project. */
  relatedRepos?: RepositoryLink[];
  /** Optional link to a live demo; the button is hidden when omitted. */
  liveUrl?: string;
  /** Technologies shown as tags; the first one is highlighted. */
  tags: string[];
  /** Short terminal-style facts about the project. */
  highlights: string[];
}

export const showcaseProjects: Project[] = [
  {
    id: "gt7overlay",
    title: "GT7 Overlay",
    description:
      "Overlay en la terminal para Gran Turismo 7 en PS5: recibe la telemetría por UDP, descifra los paquetes y muestra RPM, velocidad, marcha, tiempos de vuelta y delta en tiempo real.",
    repoUrl: "https://github.com/JonathanPinilla/gt7overlay",
    tags: ["Rust", "Tokio", "Ratatui", "Salsa20", "UDP"],
    highlights: [
      "Telemetría UDP de PS5 con descifrado Salsa20 y parser binario",
      "Interfaz TUI con RPM, velocidad, marcha, vueltas y delta",
      "Red asíncrona con Tokio y configuración por TOML",
    ],
  },
  {
    id: "quisofka",
    title: "Quisofka",
    description:
      "Plataforma full-stack de evaluación de conocimientos en programación: el estudiante recibe un código por correo, presenta un quiz cronometrado y avanza de nivel según su puntaje.",
    repoUrl: "https://github.com/JonathanPinilla/Quisofka-FA",
    relatedRepos: [
      {
        label: "Backend de estudiantes",
        url: "https://github.com/JonathanPinilla/Quisofka-B",
      },
      {
        label: "Backend de preguntas",
        url: "https://github.com/JonathanPinilla/Quisofka-BQ",
      },
    ],
    tags: ["Angular", "TypeScript", "Spring Boot", "WebFlux", "MongoDB"],
    highlights: [
      "Frontend Angular 15 con Firebase Auth y Angular Material",
      "Dos microservicios reactivos en Spring Boot 3 con MongoDB",
      "Envío de correo, OpenAPI, Docker y tests de casos de uso",
    ],
  },
  {
    id: "enterprise-arch",
    title: "EnterpriseArch Electronics",
    description:
      "Backend y frontend de una tienda electrónica construidos con Clean Architecture: dominio, casos de uso, adaptadores MongoDB y API reactiva documentada con OpenAPI.",
    repoUrl:
      "https://github.com/JonathanPinilla/EnterpriseArchElectronics",
    relatedRepos: [
      {
        label: "Frontend Angular",
        url: "https://github.com/JonathanPinilla/ElectronicArchAngular",
      },
    ],
    tags: ["Java", "Spring Boot", "WebFlux", "MongoDB", "Angular"],
    highlights: [
      "Cinco módulos Gradle: modelo, casos de uso, repositorio, web y aplicación",
      "API reactiva con Actuator y métricas para Prometheus",
      "Tests por caso de uso, JaCoCo y SonarQube",
    ],
  },
  {
    id: "heroes-silenciosos",
    title: "Heroes Silenciosos",
    description:
      "Ebook interactivo desarrollado en Unity 3D y exportado a WebGL, con demo disponible en GitHub Pages.",
    repoUrl: "https://github.com/JonathanPinilla/HeroesSilenciosos",
    liveUrl: "https://jonathanpinilla.github.io/HeroesSilenciosos/",
    tags: ["Unity", "WebGL", "GitHub Pages"],
    highlights: ["Demo en vivo publicada en GitHub Pages"],
  },
  {
    id: "reactive-apis",
    title: "Reactive Inventory & Players APIs",
    description:
      "Dos microservicios reactivos de gestión de inventario y jugadores: el servicio de inventario publica eventos en RabbitMQ al equipar o desequipar armadura, y el servicio de jugadores los consume.",
    repoUrl: "https://github.com/JonathanPinilla/ReactiveInventoriAPI",
    relatedRepos: [
      {
        label: "Players API",
        url: "https://github.com/JonathanPinilla/ReactivePlayersAPI",
      },
    ],
    tags: ["Java", "Spring Boot", "WebFlux", "RabbitMQ", "MongoDB"],
    highlights: [
      "Comunicación dirigida por eventos con RabbitMQ",
      "Persistencia reactiva con MongoDB",
      "Tests por caso de uso en ambos servicios",
    ],
  },
  {
    id: "bingo",
    title: "Bingo Game",
    description:
      "Juego de bingo full-stack desarrollado como trabajo final de la Cantera nivel 2 de Sofka University, con backend en Spring Boot y MySQL, servicio de usuarios en Node.js con MongoDB Atlas y frontend en Angular.",
    repoUrl: "https://github.com/JonathanPinilla/finalWorkCanteraSofka",
    relatedRepos: [
      {
        label: "Frontend Angular",
        url: "https://github.com/JonathanPinilla/AngularFrontBingoGame",
      },
    ],
    tags: ["Java", "Spring Boot", "MySQL", "Node.js", "Angular"],
    highlights: [
      "Backend del juego en Spring Boot con MySQL",
      "Servicio de usuarios en Node.js con MongoDB Atlas",
      "Frontend Angular para jugar",
    ],
  },
];
