import Link from "next/link";
import type { ProjectCard as ProjectCardType } from "@/types/content";
import { getProjectDisplayCategories } from "@/lib/workCategories";
import { ImageBox } from "./ImageBox";

type Props = {
  project: ProjectCardType;
  compact?: boolean;
  className?: string;
  clampSummary?: boolean;
  variant?: "default" | "featured-carousel";
  showReadMore?: boolean;
};

export function ProjectCard({ project, compact = false, className = "", clampSummary = true, showReadMore = false }: Props) {
  const year = project.startDate ? new Date(project.startDate).getFullYear() : null;
  const categories = getProjectDisplayCategories(project).slice(0, 2);
  return (
    <article className={`editorial-card h-full ${className}`}>
      <Link href={`/work/${project.slug}`} className="editorial-card-link">
        <div className="editorial-card-media">
          <ImageBox image={project.coverImage} altFallback={project.title} width={720} height={450}
            className="h-full w-full object-cover" />
        </div>
        <div className="editorial-card-body">
          {categories.length ? <p className="editorial-card-category">{categories.join(" · ")}</p> : null}
          <h3 className={`editorial-card-title${compact ? " editorial-card-title--compact" : ""}`}>{project.title}</h3>
          {project.summary ? <p className={`editorial-card-summary${clampSummary ? " line-clamp-2" : ""}`}>{project.summary}</p> : null}
          <div className="editorial-card-meta editorial-card-bottom">
            {year && !Number.isNaN(year) ? <span>{year}</span> : null}
            {project.status && project.status !== "completed" ? <span className="capitalize">{project.status.replaceAll("-", " ")}</span> : null}
            <span className="editorial-card-arrow" aria-hidden="true">{showReadMore ? "View project ↗" : "↗"}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
