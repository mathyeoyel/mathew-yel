import { sanityFetch } from "@/sanity/client";
import { allActivitiesQuery } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import type { ActivityCard as ActivityCardType } from "@/types/content";
import { SectionHeader } from "@/components/SectionHeader";
import { ActivityBrowser } from "@/components/ActivityBrowser";

export const metadata = {
  title: "Activities",
  description:
    "A living record of the moments, milestones, events, and community experiences shaping my journey in creative technology, leadership, and impact."
};

export const revalidate = 60;

async function getActivities() {
  if (!isSanityConfigured) return [];
  return sanityFetch<ActivityCardType[]>(allActivitiesQuery);
}

export default async function ActivitiesPage() {
  const activities = await getActivities();

  return (
    <main className="site-shell py-9 md:py-12">
      <SectionHeader
        as="h1"
        eyebrow="Activities"
        title="The journey, documented."
        description="A living record of the moments, milestones, events, and community experiences shaping my journey in creative technology, leadership, and impact."
      />

      {activities.length ? (
        <ActivityBrowser activities={activities} />
      ) : (
        <div className="empty-state">
          Add activities in Sanity Studio. Remember: use activityDate for back-dated public updates.
        </div>
      )}
    </main>
  );
}

