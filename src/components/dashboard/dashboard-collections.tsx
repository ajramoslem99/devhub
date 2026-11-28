import { ChevronRight, Star } from "lucide-react";
import Link from "next/link";

import { collectionsByActivity } from "@/lib/collection-activity";
import { itemTypes } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

import { itemTypeBorders, itemTypeIcons } from "./item-type-appearance";

interface CollectionCardProps {
  collection: (typeof collectionsByActivity)[number];
}

function CollectionCard({ collection }: CollectionCardProps) {
  const representedTypes = itemTypes.map((type) => ({
    ...type,
    count: collection.items.filter((item) => item.itemTypeId === type.id).length,
  }))
    .filter(({ count }) => count > 0)
    .sort((first, second) => second.count - first.count);
  const [mostCommon, nextMostCommon] = representedTypes;
  const dominantType = mostCommon?.count === nextMostCommon?.count ? undefined : mostCommon;
  const itemCount = collection.items.length;

  return (
    <li className="min-w-0">
      <Link
        href={`/collections/${collection.id}`}
        className={cn(
          "group flex h-full min-h-36 flex-col rounded-xl border border-l-2 bg-card px-4 py-3.5 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring motion-safe:transition-colors",
          dominantType && itemTypeBorders[dominantType.id],
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex flex-wrap items-center gap-x-2 text-base font-medium break-words">
            {collection.name}
            {collection.isFavorite && <Star aria-label="Favorite" role="img" className="size-3.5 fill-amber-400 text-amber-400" />}
          </h3>
          <ChevronRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">{itemCount} {itemCount === 1 ? "item" : "items"}</p>
        <p className="mt-2 text-sm text-muted-foreground">{collection.description}</p>
        {representedTypes.length > 0 && (
          <ul aria-label="Item types" className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-3 text-xs text-muted-foreground">
            {representedTypes.map((type) => {
              const Icon = itemTypeIcons[type.icon];

              return (
                <li key={type.id} className="flex items-center gap-1">
                  <Icon aria-hidden="true" color={type.color} className="size-3.5" />
                  {type.name}
                </li>
              );
            })}
          </ul>
        )}
      </Link>
    </li>
  );
}

export function DashboardCollections() {
  const recentCollections = collectionsByActivity.slice(0, 6);

  return (
    <section aria-labelledby="recent-collections-title" className="space-y-3">
      <h2 id="recent-collections-title" className="text-lg font-semibold tracking-tight">Recent collections</h2>
      {recentCollections.length === 0 ? (
        <p className="rounded-lg border bg-card px-4 py-3 text-sm text-muted-foreground">No collections yet.</p>
      ) : (
        <ul className="grid gap-3 @lg:grid-cols-2 @3xl:grid-cols-3">
          {recentCollections.map((collection) => <CollectionCard key={collection.id} collection={collection} />)}
        </ul>
      )}
    </section>
  );
}
