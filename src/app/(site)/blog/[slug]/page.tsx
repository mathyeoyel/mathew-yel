import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/client";
import { postBySlugQuery } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import type { PostDetail } from "@/types/content";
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

async function getPost(slug: string) {
  if (!isSanityConfigured) return null;
  return sanityFetch<PostDetail | null>(postBySlugQuery, { slug });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Post not found"
    };
  }

  return buildShareMetadata({
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    path: `/blog/${post.slug}`,
    coverImage: post.coverImage
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const galleryImages = filterValidImages(post.galleryImages);
  const shareUrl = buildSharePageUrl(`/blog/${post.slug}`);

  return (
    <main className="detail-page">
      <DetailHeader
        backHref="/blog"
        backLabel="Back to blog"
        title={post.title}
        summary={post.excerpt}
        url={shareUrl}
        metadata={<>
          {post.category ? <span className="detail-category">{post.category}</span> : null}
          <span>{formatDate(post.publishedAt)}</span>
          {post.readingTime ? <span>{post.readingTime} min read</span> : null}
        </>}
      />

      <div className="site-shell detail-cover">
        <DetailImage image={post.coverImage} altFallback={post.title} cover />
      </div>

      <DetailBody value={post.content} extras={galleryImages.length ? [{ id: "post-gallery", text: "More images", level: 2 }] : []}>
        <PortableContent value={post.content} />

      </DetailBody>

      <MediaGallery
        title="More images"
        images={galleryImages}
        sectionId="post-gallery"
        idPrefix={post._id}
        imageLabel={post.title}
      />
    </main>
  );
}
