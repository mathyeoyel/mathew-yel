"use client";

import { useState } from "react";
import Link from "next/link";
import type { Award } from "@/types/content";
import { matchesRecognition, publicLink, recognitionDate, recognitionFilters, type RecognitionFilter } from "@/lib/recognitions";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="recognition-link">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function RecognitionCard({ award }: { award: Award }) {
  const certificate = publicLink(award.certificateUrl);
  const verification = publicLink(award.link);
  const image = publicLink(award.image?.url);
  const date = recognitionDate(award);
  const relatedProject = award.relatedProject?.slug ? award.relatedProject : undefined;
  const relatedActivity = award.relatedActivity?.slug &&
    (!award.relatedActivity.status || award.relatedActivity.status === "published")
    ? award.relatedActivity : undefined;

  return (
    <article className="card recognition-card min-w-0 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
        <span className="font-semibold text-[var(--accent-ink)]">{award.category || "Award / Recognition"}</span>
        {date ? <span className="text-brand-body">{date}</span> : null}
      </div>
      <h3 className="mt-2 break-words text-base font-bold leading-snug text-brand-deep">{award.title}</h3>
      {award.organization ? <p className="mt-1 break-words text-sm font-medium text-brand-body">{award.organization}</p> : null}
      {award.description ? <p className="mt-2 whitespace-pre-line break-words text-sm leading-relaxed text-brand-body">{award.description}</p> : null}
      {certificate || verification || image || relatedProject || relatedActivity ? (
        <div className="recognition-links mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3">
          {certificate ? <ExternalLink href={certificate}>View certificate</ExternalLink> : null}
          {verification ? <ExternalLink href={verification}>Verify / details</ExternalLink> : null}
          {image && image !== certificate ? <ExternalLink href={image}>View photo</ExternalLink> : null}
          {relatedProject ? <Link href={`/work/${relatedProject.slug}`} className="recognition-link">Related project <span aria-hidden="true">→</span></Link> : null}
          {relatedActivity ? <Link href={`/activities/${relatedActivity.slug}`} className="recognition-link">Related activity <span aria-hidden="true">→</span></Link> : null}
        </div>
      ) : null}
    </article>
  );
}

const PAGE_SIZE = 12;

export function RecognitionBrowser({ awards }: { awards: Award[] }) {
  const [activeFilter, setActiveFilter] = useState<RecognitionFilter>("All");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filters = recognitionFilters.filter((filter) =>
    filter === "All" || awards.some((award) => matchesRecognition(award, filter))
  );
  const filtered = awards.filter((award) => matchesRecognition(award, activeFilter));

  if (!awards.length) return <p className="text-sm text-brand-body">No recognitions published yet.</p>;

  return (
    <div>
      {filters.length > 2 ? (
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter recognitions by category">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              className={`work-filter-tab${activeFilter === filter ? " work-filter-tab--active" : ""}`}
              onClick={() => {
                setActiveFilter(filter);
                setLimit(PAGE_SIZE);
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      ) : null}
      <p className="sr-only" role="status">{filtered.length} {filtered.length === 1 ? "recognition" : "recognitions"}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.slice(0, limit).map((award) => <RecognitionCard key={award._id} award={award} />)}
      </div>
      {filtered.length > limit ? (
        <button type="button" className="btn-secondary btn-secondary-light mt-4" onClick={() => setLimit((value) => value + PAGE_SIZE)}>
          Load more recognitions
        </button>
      ) : null}
    </div>
  );
}
