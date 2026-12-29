/**
 * GitHub-backed project showcase configuration.
 *
 * Flag a repository by adding the topic below on GitHub
 * (repo page → About → Topics, or `gh repo edit --add-topic portfolio-showcase`).
 * Remove the topic to hide it again — no code changes needed.
 *
 * The site never calls the GitHub API. It ships with a bundled snapshot of the
 * flagged repositories (`src/generated/showcase-projects.json`) and loads a
 * fresher copy from the `SHOWCASE_DATA_BRANCH` branch at runtime, which the
 * sync workflow (`.github/workflows/sync-showcase.yml`) republishes every hour.
 */

export const GITHUB_USERNAME = "JonathanPinilla";

/** GitHub topic used as the showcase flag on repositories. */
export const SHOWCASE_TOPIC = "portfolio-showcase";

/** Maximum number of flagged repositories shown in the section. */
export const MAX_SHOWCASE_PROJECTS = 5;

/** GitHub repository that hosts this site and the generated snapshot. */
export const SHOWCASE_REPO = "portfolio-frontend";

/** Unprotected branch the sync workflow publishes the latest snapshot to. */
export const SHOWCASE_DATA_BRANCH = "showcase-data";
