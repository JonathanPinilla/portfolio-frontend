import {
  GITHUB_USERNAME,
  MAX_SHOWCASE_PROJECTS,
  SHOWCASE_TOPIC,
} from "../config/showcase";
import showcaseRepoSnapshot from "../generated/showcase-projects.json";

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  created_at: string;
  fork: boolean;
  archived: boolean;
  license: { spdx_id: string | null; name: string } | null;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  repoName: string;
  repoHref: string;
  liveUrl?: string;
  description: string;
  language?: string;
  stack: string[];
  highlights: string[];
}

const titleCase = (value: string): string => {
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase());
};

const formatUpdatedAt = (date: string): string => {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  const formatter = new Intl.DateTimeFormat("es", {
    month: "short",
    year: "numeric",
  });

  return formatter.format(parsed).replace(".", "");
};

const resolveLiveUrl = (homepage: string | null): string | undefined => {
  if (!homepage) {
    return undefined;
  }

  const trimmed = homepage.trim();
  if (!trimmed) {
    return undefined;
  }

  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

const hasShowcaseTopic = (repo: GitHubRepo): boolean => {
  return (repo.topics ?? []).some(
    (topic) => topic.toLowerCase() === SHOWCASE_TOPIC.toLowerCase(),
  );
};

export const mapGitHubRepoToProject = (repo: GitHubRepo): ShowcaseProject => {
  const title = titleCase(repo.name);
  const topics = (repo.topics ?? []).filter(
    (topic) => topic.toLowerCase() !== SHOWCASE_TOPIC.toLowerCase(),
  );
  const updatedAt = formatUpdatedAt(repo.pushed_at);
  const highlights: string[] = [];

  if (repo.stargazers_count > 0) {
    highlights.push(
      `★ ${repo.stargazers_count} star${repo.stargazers_count === 1 ? "" : "s"}`,
    );
  }

  if (repo.forks_count > 0) {
    highlights.push(
      `⑂ ${repo.forks_count} fork${repo.forks_count === 1 ? "" : "s"}`,
    );
  }

  if (repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION") {
    highlights.push(`Licencia ${repo.license.spdx_id}`);
  }

  if (updatedAt) {
    highlights.push(`Actualizado ${updatedAt}`);
  }

  if (repo.archived) {
    highlights.push("Repositorio archivado");
  }

  return {
    id: String(repo.id),
    title,
    repoName: repo.name,
    repoHref: repo.html_url,
    liveUrl: resolveLiveUrl(repo.homepage),
    description:
      repo.description?.trim() ||
      `Proyecto público de ${GITHUB_USERNAME} disponible en GitHub.`,
    language: repo.language ?? undefined,
    stack: topics,
    highlights,
  };
};

export const parseGitHubRepos = (repos: GitHubRepo[]): ShowcaseProject[] => {
  return repos
    .filter(hasShowcaseTopic)
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }

      return (
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      );
    })
    .slice(0, MAX_SHOWCASE_PROJECTS)
    .map(mapGitHubRepoToProject);
};

export const getShowcaseProjects = (): ShowcaseProject[] => {
  return parseGitHubRepos(
    showcaseRepoSnapshot as unknown as GitHubRepo[],
  );
};
