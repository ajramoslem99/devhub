"use client";

import { Menu, PanelLeft, PanelLeftClose, Terminal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";

import { DashboardSidebar } from "./dashboard-sidebar";

interface DashboardShellProps {
  children: ReactNode;
  toolbar: ReactNode;
}

// Keep this query aligned with Tailwind's md breakpoint.
const DESKTOP_MEDIA_QUERY = "(min-width: 48rem)";
const toggleClassName = "inline-flex cursor-pointer list-none items-center gap-2 whitespace-nowrap rounded-lg border border-sidebar-border bg-background text-sm font-medium text-foreground outline-none select-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring [&::-webkit-details-marker]:hidden";
// Keep native disclosure content visible until its closing transition finishes.
const disclosureTransition = "motion-safe:[&::details-content]:transition-[content-visibility] motion-safe:[&::details-content]:transition-discrete motion-safe:[&::details-content]:duration-200";

function DashboardBrand() {
  return (
    <Link
      href="/dashboard"
      className="inline-flex items-center gap-3 rounded-lg font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
        <Terminal aria-hidden="true" className="size-5" />
      </span>
      DevHub
    </Link>
  );
}

function DashboardMobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const toggleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_MEDIA_QUERY);

    function closeMenuOnDesktop(event: MediaQueryListEvent) {
      if (event.matches && menuRef.current) menuRef.current.open = false;
    }

    desktop.addEventListener("change", closeMenuOnDesktop);
    return () => desktop.removeEventListener("change", closeMenuOnDesktop);
  }, []);

  function closeMenu() {
    if (menuRef.current) menuRef.current.open = false;
  }

  return (
    <details
      ref={menuRef}
      suppressHydrationWarning
      className={`group/menu ${disclosureTransition}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          closeMenu();
          toggleRef.current?.focus();
        }
      }}
    >
      <summary
        ref={toggleRef}
        aria-controls="dashboard-mobile-navigation"
        className={`${toggleClassName} h-11 px-3`}
      >
        <Menu aria-hidden="true" className="size-5 group-open/menu:hidden" />
        <X aria-hidden="true" className="hidden size-5 group-open/menu:block" />
        <span className="group-open/menu:hidden">Menu</span>
        <span className="hidden group-open/menu:inline">Close menu</span>
        <span
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-15 bottom-0 z-10 bg-black/65 opacity-0 group-open/menu:pointer-events-auto group-open/menu:opacity-100 motion-safe:transition-opacity motion-safe:duration-200"
        />
      </summary>

      <aside
        id="dashboard-mobile-navigation"
        aria-label="Mobile sidebar"
        className="pointer-events-none fixed top-15 bottom-0 left-0 z-20 flex w-72 max-w-[calc(100%-2.5rem)] -translate-x-full flex-col border-t border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-2xl group-open/menu:pointer-events-auto group-open/menu:translate-x-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out"
      >
        <DashboardSidebar onNavigate={closeMenu} />
      </aside>
    </details>
  );
}

export function DashboardShell({ children, toolbar }: DashboardShellProps) {
  return (
    <div className="flex min-h-svh">
      <details
        open
        suppressHydrationWarning
        className={`group/sidebar sticky top-0 z-30 hidden w-0 shrink-0 self-start open:w-60 md:block [&::details-content]:overflow-clip motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-in-out ${disclosureTransition}`}
      >
        <summary
          aria-controls="dashboard-sidebar"
          aria-label="Toggle sidebar"
          className={`${toggleClassName} absolute top-3 left-full ml-4 size-10 justify-center`}
        >
          <PanelLeft aria-hidden="true" className="size-4 group-open/sidebar:hidden" />
          <PanelLeftClose aria-hidden="true" className="hidden size-4 group-open/sidebar:block" />
        </summary>
        <aside
          id="dashboard-sidebar"
          aria-label="Dashboard sidebar"
          className="flex h-svh w-60 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground"
        >
          <div className="shrink-0 border-b border-sidebar-border px-4 py-3.5">
            <DashboardBrand />
          </div>
          <DashboardSidebar />
        </aside>
      </details>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b bg-card">
          <div className="flex h-15 items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar px-4 text-sidebar-foreground md:hidden">
            <DashboardBrand />
            <DashboardMobileMenu />
          </div>
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 px-4 py-3 sm:flex-nowrap md:pr-6 md:pl-18">
            {toolbar}
          </div>
        </header>
        <main className="min-w-0 px-4 py-6 md:px-6 md:py-7">{children}</main>
      </div>
    </div>
  );
}
