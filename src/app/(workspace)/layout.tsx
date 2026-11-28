import type { ReactNode } from "react";
import { FolderPlus, Plus, Search } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell
      toolbar={
        <>
          <div className="relative w-full min-w-0 sm:max-w-md sm:flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label="Search items"
              type="search"
              placeholder="Search items…"
              className="h-10 pl-9 disabled:opacity-100 dark:disabled:bg-background"
              disabled
            />
          </div>

          <div className="flex w-full gap-2 sm:w-auto sm:shrink-0">
            <Button type="button" variant="outline" className="h-10 grow text-xs disabled:opacity-85 sm:grow-0 sm:px-3.5 sm:text-sm" disabled>
              <FolderPlus aria-hidden="true" />
              New Collection
            </Button>
            <Button type="button" className="h-10 grow text-xs disabled:opacity-85 sm:grow-0 sm:px-3.5 sm:text-sm" disabled>
              <Plus aria-hidden="true" />
              New Item
            </Button>
          </div>
        </>
      }
    >
      {children}
    </DashboardShell>
  );
}
