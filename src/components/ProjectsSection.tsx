import { useState, type ReactNode } from "react";
import { showcaseProjects, type Project } from "../content/projects";
import { useLocale } from "../i18n/LocaleContext";
import Terminal from "./terminal/Terminal";
import SectionHeading from "./ui/SectionHeading";
import { ArrowDownIcon } from "./ui/Icons";
import "./ProjectsSection.css";

const ActionLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="terminal__action" href={href} target="_blank" rel="noreferrer">
    {children}
    <ArrowDownIcon className="icon--right" />
  </a>
);

const ProjectDetail = ({ project }: { project: Project }) => {
  const { locale, t } = useLocale();

  return (
    <Terminal
      title={`jonathanpf.dev/${project.id}`}
      className="projects__detail-terminal"
      footer={
        <div className="projects__actions">
          <ActionLink href={project.repoUrl}>
            {t.projects.viewRepository}
          </ActionLink>
          {project.relatedRepos?.map((repo) => (
            <ActionLink key={repo.url} href={repo.url}>
              {repo.label[locale]}
            </ActionLink>
          ))}
          {project.liveUrl ? (
            <ActionLink href={project.liveUrl}>
              {t.projects.viewDemo}
            </ActionLink>
          ) : null}
        </div>
      }
    >
      <p className="terminal__code">$ project --show {project.id}</p>
      <h3 className="projects__detail-title">{project.title}</h3>
      <p className="body-text">{project.description[locale]}</p>

      {project.tags.length > 0 ? (
        <ul
          className="projects__stack"
          aria-label={t.projects.technologiesLabel(project.title)}
        >
          {project.tags.map((tag, index) => (
            <li
              key={tag}
              className={`projects__tag${index === 0 ? " projects__tag--language" : ""}`}
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      {project.highlights.length > 0 ? (
        <ul className="projects__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight.en}>
              <span aria-hidden="true">&gt;</span> {highlight[locale]}
            </li>
          ))}
        </ul>
      ) : null}
    </Terminal>
  );
};

const ProjectsSection = () => {
  const { t } = useLocale();
  const [selectedProjectId, setSelectedProjectId] = useState("");

  const activeProject =
    showcaseProjects.find((project) => project.id === selectedProjectId) ??
    showcaseProjects[0];

  const selectAdjacentProject = (index: number, offset: number) => {
    const nextIndex =
      (index + offset + showcaseProjects.length) % showcaseProjects.length;
    const nextProject = showcaseProjects[nextIndex];

    setSelectedProjectId(nextProject.id);
    document.getElementById(`project-tab-${nextProject.id}`)?.focus();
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

        {activeProject ? (
          <div className="projects__explorer">
            <div
              className="projects__list"
              role="tablist"
              aria-label={t.projects.listLabel}
              aria-orientation="vertical"
            >
              {showcaseProjects.map((project, index) => {
                const isActive = project.id === activeProject.id;

                return (
                  <button
                    key={project.id}
                    id={`project-tab-${project.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`project-panel-${project.id}`}
                    tabIndex={isActive ? 0 : -1}
                    className={`projects__item${isActive ? " projects__item--active" : ""}`}
                    onClick={() => setSelectedProjectId(project.id)}
                    onKeyDown={(event) => {
                      if (
                        event.key !== "ArrowDown" &&
                        event.key !== "ArrowUp"
                      ) {
                        return;
                      }

                      event.preventDefault();
                      selectAdjacentProject(
                        index,
                        event.key === "ArrowDown" ? 1 : -1,
                      );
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
                        {project.tags.slice(0, 2).join(" · ")}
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
              <ProjectDetail project={activeProject} />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default ProjectsSection;
