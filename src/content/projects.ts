/**
 * Projects shown in the "My projects" section, in display order.
 *
 * To change the showcase, edit this file:
 * - Add a project: append an entry to `showcaseProjects`.
 * - Remove a project: delete its entry.
 * - Reorder: move entries up or down.
 *
 * Descriptions, highlights and repository labels are `LocalizedText`, so each
 * of them needs an `en` and an `es` version. Titles and tags are proper nouns
 * and are shown as-is in every locale.
 *
 * The list is kept in code on purpose. Fetching it from the GitHub API in the
 * browser breaks for visitors once GitHub's unauthenticated rate limit
 * (60 requests per hour per IP) is reached.
 */

import type { LocalizedText } from "../i18n/types";

export interface RepositoryLink {
  /** Short label shown on the link. */
  label: LocalizedText;
  url: string;
}

export interface Project {
  /** Short unique identifier, also shown in the terminal title. */
  id: string;
  /** Title shown on the card. */
  title: string;
  /** One or two sentences describing the project. */
  description: LocalizedText;
  /** Link to the main source repository. */
  repoUrl: string;
  /** Other repositories that belong to the same project. */
  relatedRepos?: RepositoryLink[];
  /** Optional link to a live demo; the button is hidden when omitted. */
  liveUrl?: string;
  /** Technologies shown as tags; the first one is highlighted. */
  tags: string[];
  /** Short terminal-style facts about the project. */
  highlights: LocalizedText[];
}

export const showcaseProjects: Project[] = [
  {
    id: "gt7overlay",
    title: "GT7 Overlay",
    description: {
      en: "Terminal overlay for Gran Turismo 7 on PS5: it receives telemetry over UDP, decrypts the packets and displays RPM, speed, gear, lap times and delta in real time.",
      es: "Overlay en la terminal para Gran Turismo 7 en PS5: recibe la telemetría por UDP, descifra los paquetes y muestra RPM, velocidad, marcha, tiempos de vuelta y delta en tiempo real.",
    },
    repoUrl: "https://github.com/JonathanPinilla/gt7overlay",
    tags: ["Rust", "Tokio", "Ratatui", "Salsa20", "UDP"],
    highlights: [
      {
        en: "PS5 UDP telemetry with Salsa20 decryption and a binary parser",
        es: "Telemetría UDP de PS5 con descifrado Salsa20 y parser binario",
      },
      {
        en: "TUI with RPM, speed, gear, laps and delta",
        es: "Interfaz TUI con RPM, velocidad, marcha, vueltas y delta",
      },
      {
        en: "Async networking with Tokio and TOML configuration",
        es: "Red asíncrona con Tokio y configuración por TOML",
      },
    ],
  },
  {
    id: "quisofka",
    title: "Quisofka",
    description: {
      en: "Full-stack platform for assessing programming knowledge: students receive a code by email, take a timed quiz and level up based on their score.",
      es: "Plataforma full-stack de evaluación de conocimientos en programación: el estudiante recibe un código por correo, presenta un quiz cronometrado y avanza de nivel según su puntaje.",
    },
    repoUrl: "https://github.com/JonathanPinilla/Quisofka-FA",
    relatedRepos: [
      {
        label: { en: "Student backend", es: "Backend de estudiantes" },
        url: "https://github.com/JonathanPinilla/Quisofka-B",
      },
      {
        label: { en: "Question backend", es: "Backend de preguntas" },
        url: "https://github.com/JonathanPinilla/Quisofka-BQ",
      },
    ],
    tags: ["Angular", "TypeScript", "Spring Boot", "WebFlux", "MongoDB"],
    highlights: [
      {
        en: "Angular 15 frontend with Firebase Auth and Angular Material",
        es: "Frontend Angular 15 con Firebase Auth y Angular Material",
      },
      {
        en: "Two reactive Spring Boot 3 microservices with MongoDB",
        es: "Dos microservicios reactivos en Spring Boot 3 con MongoDB",
      },
      {
        en: "Email sending, OpenAPI, Docker and use-case tests",
        es: "Envío de correo, OpenAPI, Docker y tests de casos de uso",
      },
    ],
  },
  {
    id: "enterprise-arch",
    title: "EnterpriseArch Electronics",
    description: {
      en: "Backend and frontend for an electronics store built with Clean Architecture: domain, use cases, MongoDB adapters and a reactive API documented with OpenAPI.",
      es: "Backend y frontend de una tienda electrónica construidos con Clean Architecture: dominio, casos de uso, adaptadores MongoDB y API reactiva documentada con OpenAPI.",
    },
    repoUrl:
      "https://github.com/JonathanPinilla/EnterpriseArchElectronics",
    relatedRepos: [
      {
        label: { en: "Angular frontend", es: "Frontend Angular" },
        url: "https://github.com/JonathanPinilla/ElectronicArchAngular",
      },
    ],
    tags: ["Java", "Spring Boot", "WebFlux", "MongoDB", "Angular"],
    highlights: [
      {
        en: "Five Gradle modules: model, use cases, repository, web and application",
        es: "Cinco módulos Gradle: modelo, casos de uso, repositorio, web y aplicación",
      },
      {
        en: "Reactive API with Actuator and Prometheus metrics",
        es: "API reactiva con Actuator y métricas para Prometheus",
      },
      {
        en: "Use-case tests, JaCoCo and SonarQube",
        es: "Tests por caso de uso, JaCoCo y SonarQube",
      },
    ],
  },
  {
    id: "heroes-silenciosos",
    title: "Heroes Silenciosos",
    description: {
      en: "Interactive ebook built with Unity 3D and exported to WebGL, with a live demo available on GitHub Pages.",
      es: "Ebook interactivo desarrollado en Unity 3D y exportado a WebGL, con demo disponible en GitHub Pages.",
    },
    repoUrl: "https://github.com/JonathanPinilla/HeroesSilenciosos",
    liveUrl: "https://jonathanpinilla.github.io/HeroesSilenciosos/",
    tags: ["Unity", "WebGL", "GitHub Pages"],
    highlights: [
      {
        en: "Live demo published on GitHub Pages",
        es: "Demo en vivo publicada en GitHub Pages",
      },
    ],
  },
  {
    id: "reactive-apis",
    title: "Reactive Inventory & Players APIs",
    description: {
      en: "Two reactive microservices for managing inventory and players: the inventory service publishes events to RabbitMQ when armor is equipped or unequipped, and the players service consumes them.",
      es: "Dos microservicios reactivos de gestión de inventario y jugadores: el servicio de inventario publica eventos en RabbitMQ al equipar o desequipar armadura, y el servicio de jugadores los consume.",
    },
    repoUrl: "https://github.com/JonathanPinilla/ReactiveInventoriAPI",
    relatedRepos: [
      {
        label: { en: "Players API", es: "Players API" },
        url: "https://github.com/JonathanPinilla/ReactivePlayersAPI",
      },
    ],
    tags: ["Java", "Spring Boot", "WebFlux", "RabbitMQ", "MongoDB"],
    highlights: [
      {
        en: "Event-driven communication with RabbitMQ",
        es: "Comunicación dirigida por eventos con RabbitMQ",
      },
      {
        en: "Reactive persistence with MongoDB",
        es: "Persistencia reactiva con MongoDB",
      },
      {
        en: "Use-case tests in both services",
        es: "Tests por caso de uso en ambos servicios",
      },
    ],
  },
  {
    id: "bingo",
    title: "Bingo Game",
    description: {
      en: "Full-stack bingo game built as the final project for level 2 of Sofka University's Cantera program, with a Spring Boot and MySQL backend, a Node.js user service with MongoDB Atlas and an Angular frontend.",
      es: "Juego de bingo full-stack desarrollado como trabajo final de la Cantera nivel 2 de Sofka University, con backend en Spring Boot y MySQL, servicio de usuarios en Node.js con MongoDB Atlas y frontend en Angular.",
    },
    repoUrl: "https://github.com/JonathanPinilla/finalWorkCanteraSofka",
    relatedRepos: [
      {
        label: { en: "Angular frontend", es: "Frontend Angular" },
        url: "https://github.com/JonathanPinilla/AngularFrontBingoGame",
      },
    ],
    tags: ["Java", "Spring Boot", "MySQL", "Node.js", "Angular"],
    highlights: [
      {
        en: "Game backend in Spring Boot with MySQL",
        es: "Backend del juego en Spring Boot con MySQL",
      },
      {
        en: "User service in Node.js with MongoDB Atlas",
        es: "Servicio de usuarios en Node.js con MongoDB Atlas",
      },
      {
        en: "Angular frontend for playing",
        es: "Frontend Angular para jugar",
      },
    ],
  },
];
