"use client";

import { useRef, useState } from "react";
import type { ImageWithAlt } from "@/types/content";
import { hasImage } from "@/lib/image";
import { ImageBox } from "./ImageBox";
import { ImageLightbox } from "./ImageLightbox";

type Props = { image?: ImageWithAlt; altFallback: string; className?: string; cover?: boolean };

export function DetailImage({ image, altFallback, className = "", cover = false }: Props) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  if (!image || !hasImage(image)) return null;

  return (
    <figure className={className}>
      <button
        ref={triggerRef}
        type="button"
        className={`detail-image-trigger${cover ? " detail-image-cover" : ""}`}
        aria-label={`View ${image.alt || altFallback} in full screen`}
        onClick={() => setOpen(true)}
      >
        <ImageBox image={image} altFallback={altFallback} fit="max" width={image.width ?? 1400}
          height={image.height ?? 900} hideIfMissing className="detail-image-preview" />
      </button>
      {image.caption ? <figcaption className="portable-image-caption">{image.caption}</figcaption> : null}
      {open ? (
        <ImageLightbox images={[image]} initialIndex={0} open={open}
          onClose={() => { setOpen(false); triggerRef.current?.focus(); }} />
      ) : null}
    </figure>
  );
}
