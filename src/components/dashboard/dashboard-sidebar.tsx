import {
  Code,
  File,
  FolderOpen,
  Image as ImageIcon,
  Link as LinkIcon,
  Sparkles,
  Star,
  StickyNote,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, type ReactNode } from "react";

import { collections, currentUser, items, itemTypes } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const typeIcons = { Code, File, Image: ImageIcon, Link: LinkIcon, Sparkles, StickyNote, Terminal };
const collectionActivity = collections.map((collection) => {
  const collectionItems = items.filter((item) => item.collectionIds.includes(collection.id));
  const lastUpdated = collectionItems.reduce(
    (latest, item) => Math.max(latest, Date.parse(item.updatedAt)),
    0,
  );

  return { ...collection, count: collectionItems.length, lastUpdated };
});
const favorites = collectionActivity.filter((collection) => collection.isFavorite);
const recent = collectionActivity
  .filter((collection) => !collection.isFavorite)
  .sort((first, second) => second.lastUpdated - first.lastUpdated)
  .slice(0, 3);

interface SidebarLinkProps {
  href: string;
  label: string;
  icon: LucideIcon;
  iconColor?: string;
  detail: ReactNode;
  active: boolean;
  onNavigate?: () => void;
}

function SidebarLink({ href, label, icon: Icon, iconColor, detail, active, onNavigate }: SidebarLinkProps) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        onNavigate={onNavigate}
        className={cn(
          "flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 text-sm outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sidebar-ring md:min-h-9",
          active && "bg-sidebar-accent text-sidebar-accent-foreground",
        )}
      >
        <Icon aria-hidden="true" color={iconColor} className="size-4 shrink-0" />
        <span className="min-w-0 flex-1 truncate">{label}</span>
        <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{detail}</span>
      </Link>
    </li>
  );
}

interface CollectionLinksProps {
  collections: typeof collectionActivity;
  pathname: string | null;
  onNavigate?: () => void;
}

function CollectionLinks({ collections, pathname, onNavigate }: CollectionLinksProps) {
  return (
    <ul className="mt-1 space-y-0.5">
      {collections.map((collection) => {
        const href = `/collections/${collection.id}`;

        return (
          <SidebarLink
            key={collection.id}
            href={href}
            label={collection.name}
            icon={FolderOpen}
            detail={collection.isFavorite ? (
              <Star aria-hidden="true" className="size-3.5 fill-amber-400 text-amber-400" />
            ) : collection.count}
            active={pathname === href}
            onNavigate={onNavigate}
          />
        );
      })}
    </ul>
  );
}

function ActiveSidebarPath({ onChange }: { onChange: (pathname: string) => void }) {
  const pathname = usePathname();

  useEffect(() => onChange(pathname), [onChange, pathname]);

  return null;
}

export function DashboardSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const [pathname, setPathname] = useState<string | null>(null);
  const initials = currentUser.name.trim().split(/\s+/).slice(0, 2).map((name) => name[0]).join("");

  return (
    <>
      <Suspense>
        <ActiveSidebarPath onChange={setPathname} />
      </Suspense>
      <nav aria-label="Dashboard navigation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
        <h2 className="px-2.5 text-xs font-medium text-muted-foreground">Types</h2>
        <ul className="mt-2 space-y-0.5">
          {itemTypes.map((type) => {
            const href = `/items/${type.id}`;

            return (
              <SidebarLink
                key={type.id}
                href={href}
                label={type.name}
                icon={typeIcons[type.icon]}
                iconColor={type.color}
                detail={items.filter((item) => item.itemTypeId === type.id).length}
                active={pathname === href}
                onNavigate={onNavigate}
              />
            );
          })}
        </ul>

        <div className="mt-4 border-t border-sidebar-border pt-4">
          <h2 className="px-2.5 text-xs font-medium text-muted-foreground">Collections</h2>
          <h3 className="mt-3 px-2.5 text-xs text-muted-foreground">Favorites</h3>
          <CollectionLinks collections={favorites} pathname={pathname} onNavigate={onNavigate} />
          <h3 className="mt-3 px-2.5 text-xs text-muted-foreground">Recent</h3>
          <CollectionLinks collections={recent} pathname={pathname} onNavigate={onNavigate} />
        </div>
      </nav>

      <div className="flex shrink-0 items-center gap-3 border-t border-sidebar-border px-4 py-3.5">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{currentUser.name}</p>
          <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
        </div>
      </div>
    </>
  );
}
