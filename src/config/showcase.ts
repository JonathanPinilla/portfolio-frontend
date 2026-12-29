/**
 * GitHub-backed project showcase configuration.
 *
 * Flag a repository by adding the topic below on GitHub
 * (repo page → About → Topics, or `gh repo edit --add-topic portfolio-showcase`).
 * Remove the topic to hide it again — no code changes or redeploys needed.
 */

export const GITHUB_USERNAME = "JonathanPinilla";

/** GitHub topic used as the showcase flag on repositories. */
export const SHOWCASE_TOPIC = "portfolio-showcase";

/** Maximum number of flagged repositories shown in the section. */
export const MAX_SHOWCASE_PROJECTS = 5;

/** Cache GitHub responses in sessionStorage for 10 minutes. */
export const SHOWCASE_CACHE_TTL_MS = 10 * 60 * 1000;
