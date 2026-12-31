import type { Award } from "@/types/content";

export const recognitionFilters = [
  "All",
  "Awards",
  "Certifications",
  "Participation & appreciation",
  "Other recognition"
] as const;

export type RecognitionFilter = (typeof recognitionFilters)[number];

export function recognitionGroup(category?: string): Exclude<RecognitionFilter, "All"> {
  switch (category) {
    case undefined:
    case null:
    case "":
    case "Award":
      return "Awards";
    case "Professional certification":
    case "Certificate of completion":
      return "Certifications";
    case "Certificate of participation":
    case "Certificate of appreciation":
      return "Participation & appreciation";
    default:
      return "Other recognition";
  }
}

export function matchesRecognition(award: Award, filter: RecognitionFilter) {
  return filter === "All" || recognitionGroup(award.category) === filter;
}

export function recognitionDate(award: Award) {
  if (award.date) {
    const date = new Date(award.date);
    if (!Number.isNaN(date.getTime())) {
      return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      }).format(date);
    }
  }
  return award.year || "";
}

export function publicLink(url?: string | null) {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
  } catch {
    // Do not render malformed or unsafe URLs.
  }
  return undefined;
}
