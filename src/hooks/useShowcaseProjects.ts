import { useEffect, useState } from "react";
import {
  GITHUB_USERNAME,
  SHOWCASE_DATA_BRANCH,
  SHOWCASE_REPO,
} from "../config/showcase";
import {
  getShowcaseProjects,
  parseGitHubRepos,
  type GitHubRepo,
  type ShowcaseProject,
} from "../lib/github";

const SHOWCASE_DATA_URL = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${SHOWCASE_REPO}/${SHOWCASE_DATA_BRANCH}/src/generated/showcase-projects.json`;
const FETCH_TIMEOUT_MS = 5000;

/** Snapshot bundled at build time: shown immediately and kept if the live list fails. */
const bundledProjects = getShowcaseProjects();

const isGitHubRepo = (value: unknown): value is GitHubRepo => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const repo = value as Partial<GitHubRepo>;

  return (
    typeof repo.id === "number" &&
    typeof repo.name === "string" &&
    typeof repo.html_url === "string" &&
    Array.isArray(repo.topics)
  );
};

/** Returns null when the payload is not a usable project list. */
const parseShowcaseData = (value: unknown): ShowcaseProject[] | null => {
  if (!Array.isArray(value)) {
    return null;
  }

  const repos = value.filter(isGitHubRepo);

  if (repos.length === 0 && value.length > 0) {
    return null;
  }

  return parseGitHubRepos(repos);
};

export const useShowcaseProjects = () => {
  const [projects, setProjects] = useState<ShowcaseProject[]>(bundledProjects);
  // The bundled list renders instantly, so only an empty bundle needs a loading state.
  const [settled, setSettled] = useState(bundledProjects.length > 0);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      FETCH_TIMEOUT_MS,
    );

    fetch(SHOWCASE_DATA_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Showcase data request failed with status ${response.status}.`,
          );
        }

        return response.json() as Promise<unknown>;
      })
      .then((data) => {
        const liveProjects = parseShowcaseData(data);

        if (liveProjects) {
          setProjects(liveProjects);
        }
      })
      .catch(() => {
        // The live list is unavailable: keep showing the bundled snapshot.
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
        setSettled(true);
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return { projects, settled };
};
