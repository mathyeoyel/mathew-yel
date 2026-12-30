import Link from "next/link";
import type { ReactNode } from "react";
import type { PortableTextBlock } from "sanity";
import { getContentHeadings, type ContentHeading } from "@/lib/contentHeadings";
import { ShareButtons } from "./ShareButtons";

type HeaderProps = {
  backHref: string;
  backLabel: string;
  title: string;
  summary?: string;
  metadata?: ReactNode;
  facts?: ReactNode;
  url: string;
};

export function DetailHeader({ backHref, backLabel, title, summary, metadata, facts, url }: HeaderProps) {
  return (
    <header className="detail-header site-shell">
      <div className="detail-header-top">
        <Link href={backHref} className="detail-back">← {backLabel}</Link>
        <ShareButtons title={title} description={summary} url={url} />
      </div>
      {metadata ? <div className="detail-meta">{metadata}</div> : null}
      <h1 className="detail-title">{title}</h1>
      {summary ? <p className="detail-summary">{summary}</p> : null}
      {facts ? <dl className="detail-facts">{facts}</dl> : null}
    </header>
  );
}

function ContentsLinks({ headings }: { headings: ContentHeading[] }) {
  return (
    <ol className="detail-contents-list">
      {headings.map(({ id, text, level }) => (
        <li key={id} className={level === 3 ? "detail-contents-sub" : undefined}>
          <a href={`#${id}`}>{text}</a>
        </li>
      ))}
    </ol>
  );
}

export function DetailBody({ value, children, extras = [] }: {
  value?: PortableTextBlock[];
  children: ReactNode;
  extras?: ContentHeading[];
}) {
  const headings = [...getContentHeadings(value), ...extras];
  const hasContents = headings.length >= 2;

  return (
    <div className={`site-shell detail-body${hasContents ? " detail-body--with-contents" : ""}`}>
      {hasContents ? (
        <aside className="detail-contents" aria-label="On this page">
          <div className="detail-contents-desktop">
            <p className="detail-contents-heading">On this page</p>
            <nav aria-label="Contents"><ContentsLinks headings={headings} /></nav>
          </div>
          <details className="detail-contents-mobile">
            <summary>On this page</summary>
            <nav aria-label="Contents"><ContentsLinks headings={headings} /></nav>
          </details>
        </aside>
      ) : null}
      <div className="detail-reading">{children}</div>
    </div>
  );
}
