import type { SectionId } from "../content/portfolio";

/** URL path for each top-level page. */
export const sectionPaths: Record<SectionId, string> = {
  home: "/",
  about: "/about",
  projects: "/projects",
  contact: "/contact",
};

/** Resolves a pathname to the page it belongs to, defaulting to home. */
export const sectionFromPathname = (pathname: string): SectionId => {
  const normalized = pathname.replace(/\/+$/, "") || "/";

  switch (normalized) {
    case "/about":
      return "about";
    case "/projects":
      return "projects";
    case "/contact":
      return "contact";
    default:
      return "home";
  }
};
