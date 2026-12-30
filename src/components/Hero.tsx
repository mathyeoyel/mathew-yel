import Link from "next/link";
import type { Profile } from "@/types/content";
import { fallbackProfile } from "@/lib/fallbacks";
import { ImageBox } from "./ImageBox";

type Props = {
  profile?: Profile | null;
};

export function Hero({ profile }: Props) {
  const data = profile || fallbackProfile;

  return (
    <section className="section-dark">
      <div className="site-shell hero-layout grid items-center gap-6 py-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12 md:py-12">
        <div className="order-1">
          <p className="eyebrow tracking-[0.28em]">
            {data.location || "Juba, South Sudan"}
          </p>
          <h1 className="hero-heading mt-3 font-bold tracking-tight">
            {data.headline}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-brand-muted">
            {data.shortBio}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
            <Link href={data.ctaPrimary?.href || "/work"} className="btn-primary">
              {data.ctaPrimary?.text || "View My Work"}
            </Link>
            <Link href={data.ctaSecondary?.href || "/activities"} className="btn-secondary">
              {data.ctaSecondary?.text || "Follow My Journey"}
            </Link>
          </div>

        </div>

        <div className="order-2 overflow-hidden rounded-lg bg-[#1a1a1a]">
          <ImageBox
            image={data.heroImage}
            altFallback={data.name}
            width={900}
            height={1100}
            variant="dark"
            className="hero-portrait w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

