import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { sanityFetch } from "@/sanity/client";
import { projectBySlugQuery } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import type { ProjectDetail } from "@/types/content";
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

async function getProject(slug: string) {
  if (!isSanityConfigured) return null;
  return sanityFetch<ProjectDetail | null>(projectBySlugQuery, { slug });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: "Project not found"
    };
  }

  return buildShareMetadata({
    title: project.seo?.title || project.title,
    description: project.seo?.description || project.summary,
    path: `/work/${project.slug}`,
    coverImage: project.coverImage
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) notFound();

  const galleryImages = filterValidImages(project.galleryImages);
  const shareUrl = buildSharePageUrl(`/work/${project.slug}`);

  return (
    <main className="detail-page">
      <DetailHeader
        backHref="/work"
        backLabel="Back to work"
        title={project.title}
        summary={project.summary}
        url={shareUrl}
        metadata={project.categories?.length ? project.categories.join(" · ") : project.category}
        facts={<>
          {project.role ? <div><dt>Role</dt><dd>{project.role}</dd></div> : null}
          {project.client ? <div><dt>Client</dt><dd>{project.client}</dd></div> : null}
          {project.status ? <div><dt>Status</dt><dd className="capitalize">{project.status.replaceAll("-", " ")}</dd></div> : null}
          {project.startDate ? <div><dt>Started</dt><dd>{formatDate(project.startDate)}</dd></div> : null}
          {project.projectUrl ? <div><dt>Website</dt><dd><a href={project.projectUrl} target="_blank" rel="noreferrer" className="detail-back">Visit project ↗</a></dd></div> : null}
        </>}
      />

      <div className="site-shell detail-cover">
        <DetailImage image={project.coverImage} altFallback={project.title} cover />
      </div>

      <DetailBody value={project.description} extras={[
          ...(project.technologies?.length ? [{ id: "project-tools", text: "Tools & technologies", level: 2 }] : []),
          ...(galleryImages.length ? [{ id: "project-gallery", text: "Project images", level: 2 }] : [])
        ]}>
        <PortableContent value={project.description} />
        {project.technologies?.length ? (
          <section className="detail-secondary" id="project-tools">
            <h2 className="text-xl font-bold">Tools & technologies</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => <span key={tech} className="tag tag-muted">{tech}</span>)}
            </div>
          </section>
        ) : null}
      </DetailBody>

      <MediaGallery
        title="Project images"
        images={galleryImages}
        sectionId="project-gallery"
        idPrefix={project._id}
        imageLabel={project.title}
      />
    </main>
  );
}
