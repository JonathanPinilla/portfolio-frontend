import { useCallback, useEffect, useState } from "react";
import { SHOWCASE_CACHE_TTL_MS } from "../config/showcase";
import { fetchShowcaseProjects, type ShowcaseProject } from "../lib/github";

type ShowcaseStatus = "loading" | "success" | "error";

interface CachedShowcase {
  timestamp: number;
  projects: ShowcaseProject[];
}

const CACHE_KEY = "portfolio:showcase-projects:v1";

const readCache = (): ShowcaseProject[] | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as CachedShowcase;
    if (
      !parsed ||
      typeof parsed.timestamp !== "number" ||
      !Array.isArray(parsed.projects)
    ) {
      return null;
    }

    if (Date.now() - parsed.timestamp > SHOWCASE_CACHE_TTL_MS) {
      window.sessionStorage.removeItem(CACHE_KEY);
      return null;
    }

    return parsed.projects;
  } catch {
    return null;
  }
};

const writeCache = (projects: ShowcaseProject[]) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const payload: CachedShowcase = {
      timestamp: Date.now(),
      projects,
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Storage may be unavailable (private mode/quota). Fetching still works.
  }
};

export const useShowcaseProjects = () => {
  const cachedProjects = readCache();
  const [projects, setProjects] = useState<ShowcaseProject[]>(
    cachedProjects ?? [],
  );
  const [status, setStatus] = useState<ShowcaseStatus>(
    cachedProjects ? "success" : "loading",
  );
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (reloadKey === 0 && readCache()) {
      return;
    }

    const controller = new AbortController();
    let cancelled = false;

    fetchShowcaseProjects(controller.signal)
      .then((nextProjects) => {
        if (cancelled) {
          return;
        }
        setProjects(nextProjects);
        setStatus("success");
        writeCache(nextProjects);
      })
      .catch((fetchError: unknown) => {
        if (cancelled || controller.signal.aborted) {
          return;
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "No se pudieron cargar los proyectos desde GitHub.",
        );
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [reloadKey]);

  const retry = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.removeItem(CACHE_KEY);
      } catch {
        // Ignore storage errors.
      }
    }
    setStatus("loading");
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  return { projects, status, error, retry };
};
