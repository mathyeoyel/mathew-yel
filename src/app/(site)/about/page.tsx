import { sanityFetch } from "@/sanity/client";
import { allAwardsQuery, profileQuery } from "@/sanity/queries";
import { fallbackProfile } from "@/lib/fallbacks";
import { isSanityConfigured } from "@/sanity/env";
import type { Award, Profile } from "@/types/content";
import { SectionHeader } from "@/components/SectionHeader";
import { ImageBox } from "@/components/ImageBox";
import { hasImage } from "@/lib/image";
import { PortableContent } from "@/components/PortableContent";
import { RecognitionBrowser } from "@/components/RecognitionBrowser";

export const metadata = {
  title: "About",
  description: "About Mathew Yel, creative technologist and founder of VikraHub."
};

async function getProfile(): Promise<Profile> {
  if (!isSanityConfigured) return fallbackProfile;
  return (await sanityFetch<Profile>(profileQuery)) || fallbackProfile;
}

export default async function AboutPage() {
  const [profile, awards] = await Promise.all([
    getProfile(),
    isSanityConfigured ? sanityFetch<Award[]>(allAwardsQuery) : Promise.resolve([])
  ]);

  return (
    <main className="mx-auto max-w-4xl px-5 py-9 md:py-12">
      <div className="grid items-start gap-5 sm:grid-cols-[1fr_12rem] md:gap-8 mb-6">
      <SectionHeader
        as="h1"
        eyebrow="About"
        title={profile.name}
        description={profile.shortBio}
      />
      {hasImage(profile.heroImage) ? (
        <ImageBox image={profile.heroImage} altFallback={profile.name} width={480} height={480} className="w-full max-h-56 rounded-lg object-cover" hideIfMissing />
      ) : null}
      </div>

      {profile.fullBio?.length ? (
        <PortableContent value={profile.fullBio} />
      ) : (
        <div className="empty-state">
          Add your full bio in Sanity Studio. Suggested direction: tell the story from Yelose Graphics, to VikraHub, to UI/UX and product-building work in South Sudan.
        </div>
      )}

      {profile.currentFocus?.length ? (
        <section className="mt-8">
          <h2 className="text-2xl font-black text-brand-deep">Current focus</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {profile.currentFocus.map((item) => (
              <div
                key={item}
                className="rounded-sm border border-brand-border-light bg-brand-light p-3 text-sm font-semibold text-brand-body"
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <section id="recognition" className="mt-8 scroll-mt-24 border-t border-brand-border-light pt-7" aria-labelledby="recognition-heading">
        <h2 id="recognition-heading" className="section-heading mb-4 font-bold tracking-tight text-brand-deep">
          Awards &amp; Recognition
        </h2>
        <RecognitionBrowser awards={awards} />
      </section>
    </main>
  );
}

