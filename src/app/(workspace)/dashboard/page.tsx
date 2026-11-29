import { Clock3, FolderHeart, FolderOpen, Layers, Pin, Star } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { DashboardCollections } from "@/components/dashboard/dashboard-collections";
import { DashboardItemList } from "@/components/dashboard/dashboard-item-list";
import { getDashboardCollections, getDemoCollectionOwnerId } from "@/lib/db/collections";
import { items } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Dashboard | DevHub",
  description: "Your developer knowledge workspace.",
};

// Include the request-time collections in the initial HTML.
export const instant = false;

const itemsByRecency = [...items].sort(
  (first, second) => Date.parse(second.updatedAt) - Date.parse(first.updatedAt),
);

export default async function DashboardPage() {
  await connection();
  const ownerId = getDemoCollectionOwnerId();
  const collections = ownerId
    ? await getDashboardCollections(ownerId).catch((error: unknown) => {
        console.error("Failed to load dashboard collections", error);
        return null;
      })
    : { stats: { total: 0, favorites: 0 }, recent: [] };

  const stats = [
    { label: "Total items", value: items.length, icon: Layers },
    { label: "Total collections", value: collections?.stats.total ?? "Unavailable", icon: FolderOpen },
    { label: "Favorite items", value: items.filter((item) => item.isFavorite).length, icon: Star },
    { label: "Favorite collections", value: collections?.stats.favorites ?? "Unavailable", icon: FolderHeart },
  ];

  return (
    <div className="@container mx-auto max-w-7xl space-y-8">
      <section aria-labelledby="dashboard-title" className="space-y-4">
        <h1 id="dashboard-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Dashboard</h1>
        <dl aria-label="Workspace statistics" className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl border bg-card px-3.5 py-3 sm:px-4">
              <dt className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm">
                <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                {label}
              </dt>
              <dd className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <DashboardCollections recentCollections={collections?.recent ?? null} />
      <DashboardItemList
        title="Pinned items"
        headingId="pinned-items-title"
        icon={Pin}
        items={itemsByRecency.filter((item) => item.isPinned)}
        emptyMessage="No pinned items yet."
      />
      <DashboardItemList
        title="Recent items"
        headingId="recent-items-title"
        icon={Clock3}
        items={itemsByRecency.slice(0, 10)}
        emptyMessage="No items yet."
      />
    </div>
  );
}
