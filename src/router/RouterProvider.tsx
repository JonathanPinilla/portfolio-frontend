import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { RouterContext, type RouterContextValue } from "./RouterContext";
import { sectionFromPathname } from "./paths";

interface RouterProviderProps {
  children: ReactNode;
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
};

/**
 * Minimal client-side router for the portfolio's top-level pages.
 *
 * Each navigation updates the URL with the History API and starts the new
 * page at the top, so links never land halfway down a previous section.
 */
const RouterProvider = ({ children }: RouterProviderProps) => {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  const navigate = useCallback((path: string) => {
    if (path === window.location.pathname) {
      scrollToTop();
      return;
    }

    window.history.pushState(null, "", path);
    setPathname(path);
  }, []);

  const section = sectionFromPathname(pathname);
  const value = useMemo<RouterContextValue>(
    () => ({ section, navigate }),
    [section, navigate],
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
};

export default RouterProvider;
