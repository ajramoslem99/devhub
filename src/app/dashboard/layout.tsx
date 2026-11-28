import { Plus, Search, Terminal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="grid min-h-svh grid-rows-[auto_auto_auto_1fr] md:grid-cols-[15rem_minmax(0,1fr)] md:grid-rows-[auto_1fr]">
      <div className="flex items-center gap-3 border-b border-sidebar-border bg-sidebar px-5 py-3 text-sidebar-foreground md:border-r">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
          <Terminal aria-hidden="true" className="size-5" />
        </span>
        <span className="text-base font-semibold tracking-tight">DevHub</span>
      </div>

      <header className="flex min-w-0 items-center justify-between gap-3 border-b bg-card px-4 py-3 md:col-start-2 md:row-start-1 md:px-6">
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
      </header>

      <aside
        aria-labelledby="dashboard-sidebar-title"
        className="border-b border-sidebar-border bg-sidebar px-5 py-5 text-sidebar-foreground md:col-start-1 md:row-start-2 md:border-r md:border-b-0 md:py-7"
      >
        <h2 id="dashboard-sidebar-title" className="text-sm font-medium text-muted-foreground">
          Sidebar
        </h2>
      </aside>

      <main className="min-w-0 px-4 py-6 md:col-start-2 md:row-start-2 md:px-6 md:py-7">
        {children}
      </main>
    </div>
  );
}
