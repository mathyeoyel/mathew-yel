import type { PortableTextBlock } from "sanity";

export type ContentHeading = { id: string; text: string; level: number };

export function contentHeadingId(key?: string) {
  return key ? "section-" + key : undefined;
}

export function getContentHeadings(value?: PortableTextBlock[]): ContentHeading[] {
  return (value ?? []).flatMap((block): ContentHeading[] => {
    if (block._type !== "block" || (block.style !== "h2" && block.style !== "h3")) return [];
    const id = contentHeadingId(block._key);
    const children = Array.isArray(block.children) ? block.children as unknown[] : [];
    const text = children.map((child) => {
      if (!child || typeof child !== "object" || !("text" in child)) return "";
      return typeof child.text === "string" ? child.text : "";
    }).join("").trim();
    return id && text ? [{ id, text, level: block.style === "h3" ? 3 : 2 }] : [];
  });
}
