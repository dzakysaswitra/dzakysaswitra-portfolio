"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CaseStudyModal } from "@/components/case-study-modal";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

type ProjectModalContextValue = {
  selectedProject: ProjectItem | null;
  openProject: (projectOrId: ProjectItem | string) => void;
  closeProject: () => void;
};

const ProjectModalContext = createContext<ProjectModalContextValue | undefined>(
  undefined,
);

function findProject(projectOrId: ProjectItem | string): ProjectItem | null {
  if (typeof projectOrId !== "string") return projectOrId;
  return PROJECTS.find((p) => p.id === projectOrId) ?? null;
}

export function ProjectModalProvider({ children }: { children: ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  // Open deep-linked ?project=<id> on initial load & handle browser navigation
  useEffect(() => {
    const syncFromUrl = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const slug = params.get("project");
        setSelectedProject(slug ? findProject(slug) : null);
      } catch {
        // Ignore restricted URL access
      }
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const openProject = useCallback((projectOrId: ProjectItem | string) => {
    const target = findProject(projectOrId);
    if (!target) return;
    setSelectedProject(target);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("project", target.id);
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history errors
    }
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("project")) {
        url.searchParams.delete("project");
        window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      // Ignore history errors
    }
  }, []);

  const value = useMemo(
    () => ({ selectedProject, openProject, closeProject }),
    [selectedProject, openProject, closeProject],
  );

  return (
    <ProjectModalContext.Provider value={value}>
      {children}
      <CaseStudyModal project={selectedProject} onClose={closeProject} />
    </ProjectModalContext.Provider>
  );
}

export function useProjectModal() {
  const ctx = useContext(ProjectModalContext);
  if (!ctx) {
    throw new Error("useProjectModal must be used within a ProjectModalProvider");
  }
  return ctx;
}
