# Current Feature

**Demo database seed**

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

- Populate the development database using the [seed data specification](features/seed-spec.md).
- Create the verified **Demo User** (`demo@devstash.io`) with a bcryptjs password hash at cost 12. The current schema represents Free access through the absence of a billing subscription.
- Keep the seven built-in item types with their existing IDs, icons, colors, and payload kinds. The current schema identifies system types by a `null` owner.
- Give the demo user five collections with 18 items and their collection memberships.

| Collection | Sample items |
| --- | --- |
| React Patterns | 3 TypeScript snippets covering hooks, component patterns, and utilities |
| AI Workflows | 3 prompts for code review, documentation, and refactoring |
| DevOps | 1 snippet, 1 command, and 2 documentation links |
| Terminal Commands | 4 commands covering Git, Docker, processes, and package management |
| Design Resources | 4 links covering Tailwind CSS, component libraries, design systems, and icons |

## Notes

- Run `npx prisma db seed -- --demo` against the migrated development database to add the demo records. The plain `npx prisma db seed` command seeds the system types.
- Open `npm run db:studio` and inspect `User`, `Collection`, `Item`, and `ItemCollection`. The dashboard still reads its existing mock data.
- Run `node --import tsx scripts/test-db.ts` to display the demo collections and items using the pooled `DATABASE_URL`.
- The fixtures intentionally give the Free demo user five collections for development. Seed writes use stable IDs so reruns avoid duplicate demo records.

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
