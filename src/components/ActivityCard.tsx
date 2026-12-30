import Link from "next/link";
import type { ActivityCard as ActivityCardType } from "@/types/content";
import { formatDate } from "@/lib/formatDate";
import { ImageBox } from "./ImageBox";

type Props = { activity: ActivityCardType; compact?: boolean };

export function ActivityCard({ activity, compact = false }: Props) {
  return (
    <article className={`editorial-card${compact ? "" : " editorial-card--activity"}`}>
      <Link href={`/activities/${activity.slug}`} className="editorial-card-link">
        <div className="editorial-card-media">
          <ImageBox image={activity.coverImage} altFallback={activity.title} width={640} height={400}
            className="h-full w-full object-cover" />
        </div>
        <div className="editorial-card-body">
          <div className="editorial-card-meta">
            {activity.category ? <span className="editorial-card-category">{activity.category}</span> : null}
            <span>{formatDate(activity.activityDate)}</span>
          </div>
          <h3 className={`editorial-card-title${compact ? " editorial-card-title--compact" : ""}`}>{activity.title}</h3>
          {!compact && activity.location ? <p className="text-sm text-brand-body">{activity.location}</p> : null}
          {activity.shortDescription ? (
            <p className="editorial-card-summary line-clamp-2">{activity.shortDescription}</p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
