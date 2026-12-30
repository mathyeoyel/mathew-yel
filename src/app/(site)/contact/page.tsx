import { sanityFetch } from "@/sanity/client";
import { profileQuery, siteSettingsQuery } from "@/sanity/queries";
import { fallbackProfile } from "@/lib/fallbacks";
import { isSanityConfigured } from "@/sanity/env";
import type { Profile, SiteSettings } from "@/types/content";
import { getFooterSocialLinks } from "@/lib/footerLinks";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Contact",
  description:
    "Open to meaningful collaborations in design, web projects, creative technology, speaking, and community-driven initiatives."
};

async function getProfile(): Promise<Profile> {
  if (!isSanityConfigured) return fallbackProfile;
  return (await sanityFetch<Profile>(profileQuery)) || fallbackProfile;
}

export default async function ContactPage() {
  const [profile, settings] = await Promise.all([getProfile(), isSanityConfigured ? sanityFetch<SiteSettings | null>(siteSettingsQuery) : Promise.resolve(null)]);
  const whatsapp = getFooterSocialLinks(settings, profile).find((link) => link.platform === "whatsapp");

  return (
    <main className="mx-auto max-w-4xl px-5 py-9 md:py-12">
      <SectionHeader
        as="h1"
        eyebrow="Contact"
        title="Let’s build something meaningful."
        description="Open to meaningful collaborations in design, web projects, creative technology, speaking, and community-driven initiatives."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {profile.email ? (
          <a href={`mailto:${profile.email}`} className="card p-4 transition hover:border-brand-accent">
            <p className="eyebrow tracking-wide">Email</p>
            <h2 className="mt-2 text-lg font-bold break-words text-brand-deep">{profile.email}</h2>
          </a>
        ) : null}

        {profile.phone ? (
          <a href={`tel:${profile.phone}`} className="card p-4 transition hover:border-brand-accent">
            <p className="eyebrow tracking-wide">Phone</p>
            <h2 className="mt-2 text-lg font-bold break-words text-brand-deep">{profile.phone}</h2>
          </a>
        ) : null}
      </div>

      {whatsapp ? (
        <a href={whatsapp.href} target="_blank" rel="noreferrer" className="btn-primary mt-4">Message on WhatsApp</a>
      ) : null}

      {profile.socialLinks?.length ? (
        <section className="mt-8">
          <h2 className="text-2xl font-black text-brand-deep">Social links</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {profile.socialLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary btn-secondary-light px-4 py-2 text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

