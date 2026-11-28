import type { ReactNode } from "react";
import { Plus, Search } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell
      toolbar={
        <>
          <div className="relative min-w-0 flex-1 sm:max-w-md">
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

          <Button type="button" className="h-10 px-3.5 disabled:opacity-85" disabled>
            <Plus aria-hidden="true" />
            New Item
          </Button>
        </>
      }
    >
      {children}
    </DashboardShell>
  );
}
