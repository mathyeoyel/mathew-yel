import Link from "next/link";
import { sanityFetch } from "@/sanity/client";
import {
  featuredAwardsQuery,
  homepageActivitiesQuery,
  homepageProjectsQuery,
  profileQuery,
  recentPostsQuery
} from "@/sanity/queries";
import { fallbackProfile } from "@/lib/fallbacks";
import { isSanityConfigured } from "@/sanity/env";
import type { ActivityCard as ActivityCardType, Award, PostCard as PostCardType, Profile, ProjectCard as ProjectCardType } from "@/types/content";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { ActivityCard } from "@/components/ActivityCard";
import { PostCard } from "@/components/PostCard";

export const revalidate = 60;

async function fetchHomeData() {
  if (!isSanityConfigured) {
    return {
      profile: fallbackProfile,
      projects: [],
      activities: [],
      posts: [],
      awards: []
    };
  }

  const [profile, projects, activities, posts, awards] = await Promise.all([
    sanityFetch<Profile | null>(profileQuery),
    sanityFetch<ProjectCardType[]>(homepageProjectsQuery),
    sanityFetch<ActivityCardType[]>(homepageActivitiesQuery),
    sanityFetch<PostCardType[]>(recentPostsQuery),
    sanityFetch<Award[]>(featuredAwardsQuery)
  ]);

  return {
    profile: profile || fallbackProfile,
    projects,
    activities,
    posts,
    awards
  };
}

export default async function HomePage() {
  const { profile, projects, activities, posts, awards } = await fetchHomeData();

  return (
    <main>
      <Hero profile={profile} />

      <section className="home-section home-section--white">
        <div className="home-section-inner">
          <SectionHeader
            title="Selected Projects"
          />

          {projects.length ? (
            <div className="home-scroll-row home-scroll-row--cols-3">
              {projects.slice(0, 3).map((project) => (
                <ProjectCard key={project._id} project={project} compact />
              ))}
              <div className="home-scroll-row-end md:hidden" aria-hidden="true" />
            </div>
          ) : (
            <div className="empty-state">
              Enable Show on homepage for projects in Sanity Studio to feature them here.
            </div>
          )}

          <div className="home-section-footer">
            <Link href="/work" className="link-accent">
              View all projects →
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-section--soft">
        <div className="home-section-inner">
          <SectionHeader
            title="Featured Activities"
          />

          {activities.length ? (
            <div className="home-scroll-row home-scroll-row--cols-3">
              {activities.slice(0, 3).map((activity) => (
                <ActivityCard key={activity._id} activity={activity} compact />
              ))}
              <div className="home-scroll-row-end md:hidden" aria-hidden="true" />
            </div>
          ) : (
            <div className="empty-state bg-white">
              Enable Show on homepage for activities in Sanity Studio to feature them here.
            </div>
          )}

          <div className="home-section-footer">
            <Link href="/activities" className="link-accent">
              Explore activities →
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-section--soft">
        <div className="home-section-inner">
          <SectionHeader
            title="Notes, lessons, and reflections."
          />

          {posts.length ? (
            <div className="home-scroll-row home-scroll-row--cols-3">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} compact />
              ))}
              <div className="home-scroll-row-end md:hidden" aria-hidden="true" />
            </div>
          ) : (
            <div className="empty-state bg-white">
              Add blog posts in Sanity Studio when you are ready.
            </div>
          )}

          <div className="home-section-footer">
            <Link href="/blog" className="link-accent">
              Read all posts →
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-section--dark">
        <div className="home-section-inner">
          <SectionHeader
            tone="dark"
            title="Milestones worth remembering."
          />

          {awards.length ? (
            <div className="grid gap-4 md:grid-cols-3">
              {awards.map((award) => (
                <article key={award._id} className="card-dark p-4">
                  <p className="text-sm font-black text-brand-accent">{award.year || award.date?.slice(0, 4)}</p>
                  <h3 className="mt-2 text-lg font-bold">{award.title}</h3>
                  {award.organization || award.milestoneSummary || award.description ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-brand-muted">
                      {award.milestoneSummary || award.organization || award.description}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : null}
          <div className="home-section-footer">
            <Link href="/about#recognition" className="link-accent-on-dark">
              View all recognitions →
            </Link>
          </div>
        </div>
      </section>
      <section className="home-section home-section--white">
        <div className="home-section-inner flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-heading font-bold tracking-tight">Let’s build something meaningful.</h2>
          <Link href="/contact" className="btn-primary">Get in touch</Link>
        </div>
      </section>
    </main>
  );
}

