#!/usr/bin/env node
/**
 * Fetch public repositories tagged with the showcase topic from GitHub and
 * write a small static snapshot consumed by the site at build time.
 *
 * Run with GITHUB_TOKEN (or GH_TOKEN) set to use the authenticated rate limit.
 * The scheduled GitHub Actions workflow provides its own token automatically.
 */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GITHUB_USERNAME =
  process.env.SHOWCASE_GITHUB_USERNAME ?? "JonathanPinilla";
const SHOWCASE_TOPIC = (
  process.env.SHOWCASE_TOPIC ?? "portfolio-showcase"
).toLowerCase();
const MAX_SHOWCASE_PROJECTS = Number.parseInt(
  process.env.SHOWCASE_MAX_PROJECTS ?? "5",
  10,
);

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(
  scriptDirectory,
  "../src/generated/showcase-projects.json",
);

const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;

const pickRepo = (repo) => ({
  id: repo.id,
  name: repo.name,
  full_name: repo.full_name,
  html_url: repo.html_url,
  description: repo.description ?? null,
  homepage: repo.homepage ?? null,
  language: repo.language ?? null,
  topics: Array.isArray(repo.topics) ? repo.topics : [],
  stargazers_count: repo.stargazers_count ?? 0,
  forks_count: repo.forks_count ?? 0,
  pushed_at: repo.pushed_at,
  created_at: repo.created_at,
  fork: Boolean(repo.fork),
  archived: Boolean(repo.archived),
  license: repo.license
    ? {
        spdx_id: repo.license.spdx_id ?? null,
        name: repo.license.name ?? "",
      }
    : null,
});

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-showcase-sync",
};

if (token) {
  headers.Authorization = `Bearer ${token}`;
}

const fetchAllRepos = async () => {
  const repos = [];

  for (let page = 1; page <= 10; page += 1) {
    const url = new URL(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos`,
    );
    url.searchParams.set("per_page", "100");
    url.searchParams.set("page", String(page));
    url.searchParams.set("sort", "pushed");
    url.searchParams.set("type", "owner");

    const response = await fetch(url, { headers });

    if (!response.ok) {
      const rateLimitRemaining = response.headers.get("x-ratelimit-remaining");
      const rateLimited =
        (response.status === 403 || response.status === 429) &&
        rateLimitRemaining === "0";

      throw new Error(
        rateLimited
          ? "GitHub API rate limit reached. Set GITHUB_TOKEN/GH_TOKEN or run from GitHub Actions."
          : `GitHub API request failed with status ${response.status}.`,
      );
    }

    const batch = await response.json();
    if (!Array.isArray(batch)) {
      throw new Error("Unexpected response from GitHub API.");
    }

    repos.push(...batch);
    if (batch.length < 100) {
      break;
    }
  }

  return repos;
};

const hasShowcaseTopic = (repo) =>
  (repo.topics ?? []).some(
    (topic) => String(topic).toLowerCase() === SHOWCASE_TOPIC,
  );

const main = async () => {
  if (!token) {
    console.warn(
      "No GITHUB_TOKEN/GH_TOKEN set; using the lower unauthenticated rate limit.",
    );
  }

  const repos = await fetchAllRepos();
  const showcaseProjects = repos
    .filter(hasShowcaseTopic)
    .sort((a, b) => {
      if ((b.stargazers_count ?? 0) !== (a.stargazers_count ?? 0)) {
        return (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0);
      }

      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    })
    .slice(0, Math.max(0, MAX_SHOWCASE_PROJECTS))
    .map(pickRepo);

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(
    outputPath,
    `${JSON.stringify(showcaseProjects, null, 2)}\n`,
    "utf8",
  );

  console.log(
    `Synced ${showcaseProjects.length} showcase project(s) to ${outputPath}`,
  );
};

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
