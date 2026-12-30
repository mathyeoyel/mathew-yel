import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { sanityFetch } from "@/sanity/client";
import { activityBySlugQuery } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import type { ActivityDetail } from "@/types/content";
import { formatDate } from "@/lib/formatDate";
import { filterValidImages } from "@/lib/image";
import { buildShareMetadata, buildSharePageUrl } from "@/lib/shareMetadata";
import { DetailImage } from "@/components/DetailImage";
import { DetailHeader, DetailBody } from "@/components/DetailLayout";
import { PortableContent } from "@/components/PortableContent";
import { MediaGallery } from "@/components/MediaGallery";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

async function getActivity(slug: string) {
  if (!isSanityConfigured) return null;
  return sanityFetch<ActivityDetail | null>(activityBySlugQuery, { slug });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const activity = await getActivity(slug);

  if (!activity) {
    return {
      title: "Activity not found"
    };
  }

  return buildShareMetadata({
    title: activity.seo?.title || activity.title,
    description: activity.seo?.description || activity.shortDescription,
    path: `/activities/${activity.slug}`,
    coverImage: activity.coverImage
  });
}

export default async function ActivityDetailPage({ params }: Props) {
  const { slug } = await params;
  const activity = await getActivity(slug);

  if (!activity) notFound();

  const galleryImages = filterValidImages(activity.galleryImages);
  const shareUrl = buildSharePageUrl(`/activities/${activity.slug}`);

  return (
    <main className="detail-page">
      <DetailHeader
        backHref="/activities"
        backLabel="Back to activities"
        title={activity.title}
        summary={activity.shortDescription}
        url={shareUrl}
        metadata={<>
          {activity.category ? <span className="detail-category">{activity.category}</span> : null}
          <span>{formatDate(activity.activityDate)}</span>
          {activity.location ? <span>{activity.location}</span> : null}
        </>}
      />

      <div className="site-shell detail-cover">
        <DetailImage image={activity.coverImage} altFallback={activity.title} cover />
      </div>

      <DetailBody value={activity.content} extras={galleryImages.length ? [{ id: "activity-gallery", text: "More images", level: 2 }] : []}>
        <PortableContent value={activity.content} />
        {activity.relatedProject ? (
          <section className="detail-secondary rounded-lg border border-brand-border-light p-4">
            <p className="text-sm font-medium text-brand-body">Related project</p>
            <h2 className="mt-1 text-lg font-bold">
              <Link href={`/work/${activity.relatedProject.slug}`} className="detail-back">{activity.relatedProject.title} ↗</Link>
            </h2>
            {activity.relatedProject.summary ? <p className="mt-2 text-sm leading-6 text-brand-body">{activity.relatedProject.summary}</p> : null}
          </section>
        ) : null}
      </DetailBody>

      <MediaGallery
        title="More images"
        images={galleryImages}
        sectionId="activity-gallery"
        idPrefix={activity._id}
        imageLabel={activity.title}
      />
    </main>
  );
}
