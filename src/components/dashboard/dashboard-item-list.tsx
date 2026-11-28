import { File, Pin, Star, type LucideIcon } from "lucide-react";

import { itemTypes, type Item } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

import { itemTypeBorders, itemTypeIcons } from "./item-type-appearance";

const updatedDate = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function DashboardItem({ item }: { item: Item }) {
  const type = itemTypes.find(({ id }) => id === item.itemTypeId);
  const Icon = type ? itemTypeIcons[type.icon] : File;

  return (
    <li className={cn(
      "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1.5 rounded-lg border border-l-2 bg-card px-3.5 py-3 @sm:grid-cols-[auto_minmax(0,1fr)_auto]",
      itemTypeBorders[item.itemTypeId],
    )}>
      <span className="grid size-9 place-items-center rounded-md bg-muted">
        <Icon aria-hidden="true" color={type?.color} className="size-4.5" />
      </span>
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-center gap-x-1.5 text-sm font-semibold break-words">
          {item.title}
          {item.isPinned && <Pin aria-label="Pinned" role="img" className="size-3.5 text-muted-foreground" />}
          {item.isFavorite && <Star aria-label="Favorite" role="img" className="size-3.5 fill-amber-400 text-amber-400" />}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground break-words">{item.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="mr-1 font-medium text-muted-foreground">{type?.name ?? "Item"}</span>
          {item.tags.map((tag) => (
            <span key={tag} className="rounded-sm bg-muted px-1.5 py-0.5 break-all text-muted-foreground">{tag}</span>
          ))}
        </div>
      </div>
      <time dateTime={item.updatedAt} className="col-start-2 text-xs text-muted-foreground tabular-nums @sm:col-start-3">
        {updatedDate.format(new Date(item.updatedAt))}
      </time>
    </li>
  );
}

interface DashboardItemListProps {
  items: readonly Item[];
  title: string;
  headingId: string;
  icon: LucideIcon;
  emptyMessage: string;
}

export function DashboardItemList({ items, title, headingId, icon: Icon, emptyMessage }: DashboardItemListProps) {
  return (
    <section aria-labelledby={headingId} className="space-y-3">
      <h2 id={headingId} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <Icon aria-hidden="true" className="size-4.5 text-muted-foreground" />
        {title}
      </h2>
      {items.length === 0 ? (
        <p className="rounded-lg border bg-card px-4 py-3 text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => <DashboardItem key={item.id} item={item} />)}
        </ul>
      )}
    </section>
  );
}
