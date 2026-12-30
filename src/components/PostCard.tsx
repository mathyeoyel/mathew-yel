import Link from "next/link";
import type { PostCard as PostCardType } from "@/types/content";
import { formatDate } from "@/lib/formatDate";
import { ImageBox } from "./ImageBox";
import { hasImage } from "@/lib/image";

type Props = { post: PostCardType; compact?: boolean };

export function PostCard({ post, compact = false }: Props) {
  return (
    <article className="editorial-card h-full">
      <Link href={`/blog/${post.slug}`} className="editorial-card-link">
        {hasImage(post.coverImage) ? (
          <div className="editorial-card-media">
            <ImageBox image={post.coverImage} altFallback={post.title} width={720} height={450}
              className="h-full w-full object-cover" />
          </div>
        ) : null}
        <div className="editorial-card-body">
          <div className="editorial-card-meta">
            {post.category ? <span className="editorial-card-category">{post.category}</span> : null}
            <span>{formatDate(post.publishedAt)}</span>
            {post.readingTime && !compact ? <span>{post.readingTime} min read</span> : null}
          </div>
          <h3 className={`editorial-card-title${compact ? " editorial-card-title--compact" : ""}`}>{post.title}</h3>
          {post.excerpt ? <p className="editorial-card-summary line-clamp-2">{post.excerpt}</p> : null}
        </div>
      </Link>
    </article>
  );
}
