import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "sanity";
import { DetailImage } from "@/components/DetailImage";
import { contentHeadingId } from "@/lib/contentHeadings";

type Props = {
  value?: PortableTextBlock[];
};

type PortableImageValue = {
  asset?: unknown;
  alt?: string;
  caption?: string;
  _key?: string;
};

function getPortableImageDimensions(value: PortableImageValue) {
  const asset = value.asset as
    | {
        metadata?: { dimensions?: { width?: number; height?: number } };
      }
    | undefined;

  const ref = (value.asset as { _ref?: string } | undefined)?._ref;
  const dimensions = ref?.match(/-(\d+)x(\d+)-/);
  const width = asset?.metadata?.dimensions?.width ?? (dimensions ? Number(dimensions[1]) : 1200);
  const height = asset?.metadata?.dimensions?.height ?? (dimensions ? Number(dimensions[2]) : Math.round(width * 0.75));

  return { width, height };
}

function PortableImage({ image }: { image: PortableImageValue }) {
  if (!image.asset) return null;
  const { width, height } = getPortableImageDimensions(image);
  return (
    <DetailImage image={{ asset: image.asset, alt: image.alt, caption: image.caption, width, height }}
      altFallback="Article image" className="portable-image" />
  );
}

function chunkContent(value: PortableTextBlock[]) {
  const chunks: { images: boolean; blocks: PortableTextBlock[] }[] = [];
  for (const block of value) {
    const images = block._type === "image";
    const last = chunks.at(-1);
    if (last?.images === images) last.blocks.push(block);
    else chunks.push({ images, blocks: [block] });
  }
  return chunks;
}

export function PortableContent({ value }: Props) {
  if (!value?.length) return null;

  return (
    <div className="prose-content">
      {chunkContent(value).map(({ images, blocks }, index) => images ? (
        <div key={blocks[0]._key ?? index} className={blocks.length > 1 ? "portable-image-grid" : undefined}>
          {blocks.map((block, i) => <PortableImage key={block._key ?? i} image={block as PortableImageValue} />)}
        </div>
      ) : (
      <PortableText
        key={blocks[0]._key ?? index}
        value={blocks}
        components={{
          block: {
            h2: ({ children, value }) => (
              <h2 id={contentHeadingId(value._key)} className="mt-8 text-2xl font-bold tracking-tight text-brand-deep">
                {children}
              </h2>
            ),
            h3: ({ children, value }) => (
              <h3 id={contentHeadingId(value._key)} className="mt-6 text-xl font-bold tracking-tight text-brand-deep">
                {children}
              </h3>
            ),
            blockquote: ({ children }) => (
              <blockquote className="my-6 border-l-4 border-brand-accent pl-5 text-lg font-medium text-brand-body">
                {children}
              </blockquote>
            ),
            normal: ({ children }) => (
              <p className="mt-4 text-base leading-7 text-brand-body">{children}</p>
            )
          },
          list: {
            bullet: ({ children }) => (
              <ul className="mt-5 list-disc space-y-2 pl-6 text-brand-body">{children}</ul>
            ),
            number: ({ children }) => (
              <ol className="mt-5 list-decimal space-y-2 pl-6 text-brand-body">{children}</ol>
            )
          },
          marks: {
            link: ({ value, children }) => (
              <a
                href={value?.href}
                className="font-semibold text-brand-deep underline decoration-brand-accent underline-offset-4"
                target={value?.href?.startsWith("http") ? "_blank" : undefined}
                rel={value?.href?.startsWith("http") ? "noreferrer" : undefined}
              >
                {children}
              </a>
            )
          }
        }}
      />
      ))}
    </div>
  );
}

