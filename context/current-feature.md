# Current Feature

**Dashboard Collections**

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

- Replace the mock data for Recent Collections in the main dashboard with data from Neon PostgreSQL using Prisma. See the [Dashboard Collections spec](features/dashboard-collections-spec.md).
- Add collection data-fetching functions in `src/lib/db/collections.ts` and call them directly from the dashboard Server Component.
- Keep the existing grid design and show up to six recent collections. Use the most common item type to determine each card's border color and show a small icon for each distinct type in the collection.
- Update the Collections stat to show the total number of collections from the database.

## Notes

- The item sections below the collection grid are deferred to a later phase.
- Use the [dashboard screenshot](screenshots/dashboard-ui-main.png) as a visual reference if needed.

## History

<!-- Keep this updated. Earliest to latest -->

- Completed the initial Next.js and Tailwind CSS setup and removed the starter boilerplate (`74e6b9e`).
- Completed **Dashboard UI Phase 1**.
  - Initialized shadcn/ui and installed the Button and Input components.
  - Built the responsive `/dashboard` layout with shared styles and dark mode by default.
  - Added a top bar with a display-only search field and **New Item** button.
  - Added `Sidebar` and `Main` as `<h2>` placeholder headings.
  - [Phase 1 spec](features/dashboard-phase-1-spec.md) · [Dashboard screenshot](screenshots/dashboard-ui-main.png)
- Completed **Dashboard UI Phase 2**.
  - Built a collapsible desktop sidebar with an icon toggle and a mobile drawer with a labeled menu control.
  - Added native controls that work without JavaScript and CSS transitions that respect reduced-motion settings.
  - Added links to item types and collections, with favorite and recent collections and a user avatar sourced from mock data.
  - [Phase 2 spec](features/dashboard-phase-2-spec.md) · [Mock data](../src/lib/mock-data.ts)
- Completed **Dashboard UI Phase 3**.
  - Built the main dashboard with four mock-data stats cards, recent collection links, pinned items, and the 10 most recently updated items.
  - Added a display-only **New Collection** button beside **New Item** in the responsive toolbar.
  - [Phase 3 spec](features/dashboard-phase-3-spec.md) · [Dashboard screenshot](screenshots/dashboard-ui-main.png)
- Completed **Prisma + Neon PostgreSQL Setup**.
  - Configured Prisma ORM 7.10.1 with pooled application queries and a direct connection for migrations and seeding.
  - Applied the initial schema migration to Neon development, including the Auth.js models, ownership constraints, indexes, and cascading deletes.
  - Seeded and verified the seven built-in item types. Added `scripts/test-db.ts` and the `db:studio` command.
  - [Database setup spec](features/database-spec.md) · [Initial migration](../prisma/migrations/20261128191732_init/migration.sql)
- Completed **Demo database seed**.
  - Added an opt-in seed for a verified Free demo user, five collections, and 18 items with their memberships.
  - Verified the records on Neon development, including the password hash, item types, and repeatable seed runs.
  - [Seed data spec](features/seed-spec.md) · [Seed script](../prisma/seed.ts)
- Completed **Dashboard Collections**.
  - Connected the recent collection cards and both collection counts to Neon through Prisma. Cards show member counts, type icons, and an accent based on the dominant type.
  - Rendered cards in the initial HTML and added a retry action for database failures. Verified all five seeded cards and both counts in the browser with JavaScript enabled and disabled.
  - [Dashboard Collections spec](features/dashboard-collections-spec.md) · [Collection queries](../src/lib/db/collections.ts)
