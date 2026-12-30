"use client";

import { useState } from "react";
import type { ActivityCard as ActivityCardType } from "@/types/content";
import { ActivityCard } from "./ActivityCard";

const PAGE_SIZE = 12;

function activityYear(date: string) {
  return date?.match(/^\d{4}/)?.[0] ?? "Undated";
}

export function ActivityBrowser({ activities }: { activities: ActivityCardType[] }) {
  const [category, setCategory] = useState("");
  const [year, setYear] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const categories = [...new Set(activities.flatMap((activity) => activity.category ? [activity.category] : []))].sort();
  const years = [...new Set(activities.map((activity) => activityYear(activity.activityDate)))].sort().reverse();
  const filtered = activities.filter((activity) => (!category || activity.category === category) &&
    (!year || activityYear(activity.activityDate) === year));
  const groups = new Map<string, ActivityCardType[]>();
  for (const activity of filtered.slice(0, limit)) {
    const key = activityYear(activity.activityDate);
    const previous = groups.get(key);
    if (previous) previous.push(activity);
    else groups.set(key, [activity]);
  }

  return (
    <div className="activity-browser">
      <div className="flex flex-wrap items-end gap-3">
        <label className="activity-filter">
          <span>Category</span>
          <select value={category} onChange={(event) => { setCategory(event.target.value); setLimit(PAGE_SIZE); }}>
            <option value="">All categories</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="activity-filter">
          <span>Year</span>
          <select value={year} onChange={(event) => { setYear(event.target.value); setLimit(PAGE_SIZE); }}>
            <option value="">All years</option>
            {years.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <p className="pb-2 text-sm text-brand-body" role="status">{filtered.length} {filtered.length === 1 ? "activity" : "activities"}</p>
      </div>
      {groups.size ? [...groups].map(([groupYear, entries]) => (
        <section key={groupYear} className="mt-6" aria-label={groupYear}>
          <h2 className="mb-3 text-xl font-bold">{groupYear}</h2>
          <div className="grid gap-3">
            {entries.map((activity) => <ActivityCard key={activity._id} activity={activity} />)}
          </div>
        </section>
      )) : <p className="empty-state mt-4">No activities match your filters.</p>}
      {limit < filtered.length ? (
        <button type="button" className="btn-secondary btn-secondary-light mt-5" onClick={() => setLimit((count) => count + PAGE_SIZE)}>
          Load more activities
        </button>
      ) : null}
    </div>
  );
}
