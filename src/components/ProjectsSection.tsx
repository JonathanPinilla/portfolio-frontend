import { useState } from "react";
import { GITHUB_USERNAME, SHOWCASE_TOPIC } from "../config/showcase";
import { useShowcaseProjects } from "../hooks/useShowcaseProjects";
import type { ShowcaseProject } from "../lib/github";
import Terminal from "./terminal/Terminal";
import SectionHeading from "./ui/SectionHeading";
import { ArrowDownIcon } from "./ui/Icons";
import "./ProjectsSection.css";

const ProjectsSection = () => {
  const { projects, status, error, retry } = useShowcaseProjects();
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");

  const activeProject =
    projects.find((project) => project.id === selectedProjectId) ??
    projects[0];

  const renderProjectDetail = (project: ShowcaseProject) => {
    return (
      <Terminal
        title={`jonathanpf.dev/${project.repoName}`}
        className="projects__detail-terminal"
        footer={
          <div className="projects__actions">
            <a
              className="terminal__action"
              href={project.repoHref}
              target="_blank"
              rel="noreferrer"
            >
              Ver repositorio
              <ArrowDownIcon className="icon--right" />
            </a>
            {project.liveUrl ? (
              <a
                className="terminal__action"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ver demo
                <ArrowDownIcon className="icon--right" />
              </a>
            ) : null}
          </div>
        }
      >
        <p className="terminal__code">$ project --show {project.repoName}</p>
        <h3 className="projects__detail-title">{project.title}</h3>
        <p className="projects__detail-description">{project.description}</p>

        {project.language || project.stack.length > 0 ? (
          <ul
            className="projects__stack"
            aria-label={`Tecnologías de ${project.title}`}
          >
            {project.language ? (
              <li className="projects__tag projects__tag--language">
                {project.language}
              </li>
            ) : null}
            {project.stack.map((technology) => (
              <li key={technology} className="projects__tag">
                {technology}
              </li>
            ))}
          </ul>
        ) : null}

        {project.highlights.length > 0 ? (
          <ul className="projects__highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <span aria-hidden="true">&gt;</span> {highlight}
              </li>
            ))}
          </ul>
        ) : null}
      </Terminal>
    );
  };

  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-title"
    >
      <div
        className="ambient-glow ambient-glow--pink projects__glow projects__glow--left"
        aria-hidden="true"
      />
      <div
        className="ambient-glow ambient-glow--green projects__glow projects__glow--right"
        aria-hidden="true"
      />

      <div className="section__inner projects__inner">
        <SectionHeading
          id="projects-title"
          as="h2"
          align="center"
          size="md"
        >
          _My projects
        </SectionHeading>

        {status === "loading" ? (
          <div className="projects__state">
            <Terminal title="jonathanpf.dev">
              <p className="terminal__code">
                $ gh repo list {GITHUB_USERNAME} --topic {SHOWCASE_TOPIC}
                <br />
                Cargando proyectos{" "}
                <span className="terminal__cursor" aria-hidden="true">
                  |
                </span>
              </p>
            </Terminal>
          </div>
        ) : null}

        {status === "error" ? (
          <div className="projects__state">
            <Terminal title="jonathanpf.dev">
              <p className="terminal__code projects__error">
                ! {error ?? "No se pudieron cargar los proyectos desde GitHub."}
              </p>
              <button
                type="button"
                className="terminal__action projects__retry"
                onClick={retry}
              >
                Reintentar
              </button>
            </Terminal>
          </div>
        ) : null}

        {status === "success" && !activeProject ? (
          <div className="projects__state">
            <Terminal title="jonathanpf.dev">
              <p className="terminal__code">
                $ gh repo list {GITHUB_USERNAME} --topic {SHOWCASE_TOPIC}
                <br />
                0 repositorios encontrados.
              </p>
              <p className="projects__empty-hint">
                Añade el topic{" "}
                <code className="projects__inline-code">{SHOWCASE_TOPIC}</code>{" "}
                a un repositorio en GitHub para mostrarlo aquí.
              </p>
            </Terminal>
          </div>
        ) : null}

        {status === "success" && activeProject ? (
          <div className="projects__explorer">
            <div
              className="projects__list"
              role="tablist"
              aria-label="Proyectos destacados"
              aria-orientation="vertical"
            >
              {projects.map((project, index) => {
                const isActive = project.id === activeProject.id;
                const tabId = `project-tab-${project.id}`;
                const panelId = `project-panel-${project.id}`;

                return (
                  <button
                    key={project.id}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    className={`projects__item${isActive ? " projects__item--active" : ""}`}
                    onClick={() => setSelectedProjectId(project.id)}
                    onKeyDown={(event) => {
                      const nextIndex =
                        event.key === "ArrowDown"
                          ? (index + 1) % projects.length
                          : event.key === "ArrowUp"
                            ? (index - 1 + projects.length) % projects.length
                            : null;

                      if (nextIndex !== null) {
                        event.preventDefault();
                        const nextProject = projects[nextIndex];
                        setSelectedProjectId(nextProject.id);
                        document
                          .getElementById(`project-tab-${nextProject.id}`)
                          ?.focus();
                      }
                    }}
                  >
                    <span className="projects__item-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="projects__item-copy">
                      <span className="projects__item-title">
                        {project.title}
                      </span>
                      <span className="projects__item-meta">
                        {project.language ??
                          project.stack.slice(0, 2).join(" · ") ??
                          project.repoName}
                      </span>
                    </span>
                    <span className="projects__item-arrow" aria-hidden="true">
                      <ArrowDownIcon className="icon--right" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id={`project-panel-${activeProject.id}`}
              role="tabpanel"
              aria-labelledby={`project-tab-${activeProject.id}`}
              className="projects__detail"
              key={activeProject.id}
            >
              {renderProjectDetail(activeProject)}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default ProjectsSection;
