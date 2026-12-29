import { createContext, useContext } from "react";
import type { SectionId } from "../content/portfolio";

export interface RouterContextValue {
  section: SectionId;
  navigate: (path: string) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export const useRouter = (): RouterContextValue => {
  const context = useContext(RouterContext);

  if (!context) {
    throw new Error("useRouter must be used within a RouterProvider");
  }

  return context;
};
