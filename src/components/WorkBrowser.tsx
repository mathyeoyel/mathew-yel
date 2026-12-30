"use client";

import { useMemo, useState } from "react";
import type { ProjectCard } from "@/types/content";
import {
  WORK_CATEGORIES,
  countProjectsByCategory,
  getCategoryShortLabel,
  projectMatchesCategory,
  type WorkCategoryFilter
} from "@/lib/workCategories";
import { ProjectCard as ProjectCardComponent } from "@/components/ProjectCard";

type Props = {
  projects: ProjectCard[];
};

export function WorkBrowser({ projects }: Props) {
  const [activeFilter, setActiveFilter] = useState<WorkCategoryFilter>("All");

  const filteredProjects = useMemo(
    () => projects.filter((project) => projectMatchesCategory(project, activeFilter)),
    [projects, activeFilter]
  );

  return (
    <div className="work-browser">
      <section className="work-browser-section" aria-label="Browse work">
        <div className="work-filter-scroll no-scrollbar">
          <div className="work-filter-tabs" role="group" aria-label="Filter projects by category">
            {WORK_CATEGORIES.map((category) => {
              const count = countProjectsByCategory(projects, category);
              const isActive = activeFilter === category;
              const shortLabel = getCategoryShortLabel(category);
              const hasShortLabel = shortLabel !== category;

              return (
                <button
                  key={category}
                  type="button"
                  className={`work-filter-tab${isActive ? " work-filter-tab--active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(category)}
                >
                  <span
                    className={`work-filter-tab-label work-filter-tab-label--full${
                      hasShortLabel ? " work-filter-tab-label--has-short" : ""
                    }`}
                  >
                    {category}
                  </span>
                  {hasShortLabel ? (
                    <span className="work-filter-tab-label work-filter-tab-label--short">
                      {shortLabel}
                    </span>
                  ) : null}
                  <span className="work-filter-tab-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm text-brand-body" role="status">{filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}</p>
        {filteredProjects.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCardComponent key={project._id} project={project} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No projects match this category yet. Try another filter or check back soon.
          </div>
        )}
      </section>
    </div>
  );
}

