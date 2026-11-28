# DevHub · Project overview

DevHub is a personal developer knowledge base for saving, finding, and reusing snippets, prompts, commands, notes, links, and files. It brings together resources that otherwise end up in VS Code, AI chats, bookmarks, shell history, project folders, and Gists.

**Core workflow** · Capture an item in a drawer, find it by search or collection, and copy, open, or download it from the same view.

## 🎯 Who it serves

| Audience | Typical use |
| --- | --- |
| Everyday developers | Retrieve shell commands, snippets, and useful links |
| AI-first developers | Reuse prompts, system messages, workflows, and context files |
| Educators and creators | Keep code samples, explanations, and course notes together |
| Full-stack builders | Collect project templates, API examples, and implementation patterns |

## 🗂️ Items and collections

Every item has one type and can belong to several collections. A React snippet can appear in **React Patterns** and **Interview Prep** while remaining a single editable item. Removing it from one collection removes that membership. Deleting a collection removes its memberships and preserves the items. An optional default type preselects the type when creating an item from the collection, including when the collection is empty.

System types are seeded and immutable in the application. Custom types are a later Pro feature and use the same three payload kinds.

| System type | Route | Payload | Lucide icon | Color |
| --- | --- | --- | --- | --- |
| Snippet | `/items/snippets` | Text | `Code` | `#3b82f6` |
| Prompt | `/items/prompts` | Text | `Sparkles` | `#8b5cf6` |
| Command | `/items/commands` | Text | `Terminal` | `#f97316` |
| Note | `/items/notes` | Text | `StickyNote` | `#fde047` |
| File | `/items/files` | File | `File` | `#6b7280` |
| Image | `/items/images` | File | `Image` | `#ec4899` |
| Link | `/items/links` | URL | `Link` | `#10b981` |

- **Capture and edit.** Use a Markdown-capable editor for text, with syntax highlighting for code blocks and optional snippet language. Import a local source file as text into a snippet. This works on Free because it creates a text item.
- **Organize.** Tag items, favorite items and collections, pin items to the top of their lists, and view or edit collection memberships in the item drawer.
- **Reuse.** Make copy, open link, and download explicit actions. Record those actions in `lastUsedAt` for Recently Used. Keep editing history and list views independent of that timestamp.
- **Search.** Search titles, descriptions, text content, URLs, filenames, tags, and type names. Provide type, tag, and collection filters. Uploaded binaries are searchable by metadata at launch. Start with owner-scoped PostgreSQL queries and exact title matches first. Add indexed full-text or trigram search when real usage warrants it.
- **Export.** Provide a versioned JSON export with items, types, tags, collections, and memberships. ZIP adds the available attachments with a manifest mapping them to item IDs.

## 💳 Plans and rollout

| Capability | Free | Pro |
| --- | --- | --- |
| Price | Free | $8/month or $72/year |
| Items and collections | 50 items and 3 collections | Unlimited item and collection counts |
| Types | Snippet, Prompt, Command, Note, Link | All system types, including File and Image |
| Search | Basic search and filters | Same search at launch |
| File and image uploads | — | Included |
| AI | — | Tag suggestions, summaries, code explanations, prompt optimization |
| Export | — | JSON and ZIP |
| Custom types | — | Planned after launch |
| Support | Standard | Priority |

Use one server-side entitlement check for uploads, AI, exports, and quota enforcement. Enable all features for local development and test accounts in isolated environments. Keep a Free test mode available to exercise plan limits. Enforce item and collection caps inside serialized writes for each user so concurrent requests cannot both claim the final slot. A collection membership consumes no additional item slot.

**Proposed downgrade behavior.** Preserve access to existing items and attachments. Pause new uploads and other Pro actions. Resume creation of Free items or collections as soon as the corresponding count falls below its Free limit. Define per-file size, storage, and AI usage limits before enabling paid plans.

## 🎨 Interface

- Use a collapsible sidebar for item types and recent collections. Show collections as a grid with a muted accent based on the most common type. Use the default type for empty collections when set, and a neutral accent when the dominant type is tied or no default exists.
- Use each item's type color on its card border and pair it with an icon and label. List pinned items first. Use a stable secondary sort such as most recently updated.
- Open items in a keyboard-accessible drawer. Support Escape, focus restoration, and a full-width layout on small screens. The sidebar becomes a mobile drawer.
- Default to dark mode with an optional light theme. Use Notion, Linear, and Raycast as references for density and interaction. Provide visible focus states, action toasts, loading skeletons, and reduced-motion support.

## 🏗️ Architecture

Use one TypeScript codebase with **Next.js 16 App Router and React 19**, **Tailwind CSS v4 and shadcn/ui**, and **Neon PostgreSQL with Prisma ORM 7**. Server Components render authenticated pages. Client Components handle interactive drawers, editors, and upload progress. Route Handlers expose auth, uploads, AI, exports, and billing webhooks. Server-side services own authorization, validation, and entitlement checks and can be called directly from server-rendered pages. Start with PostgreSQL and revisit Redis when there is a measured caching or rate-limiting need.

```mermaid
flowchart TD
    Browser["DevHub browser UI"] --> App["Next.js pages and route handlers"]
    App --> Services["Auth and application services"]
    Services --> DB["Neon PostgreSQL"]
    Services --> R2["Private Cloudflare R2"]
    Services --> AI["OpenAI Responses API"]
    Stripe["Stripe Billing"] -->|"Signed webhook"| App
    Browser -.->|"Presigned upload or download"| R2
```

| Route | Purpose |
| --- | --- |
| `/items`, `/items/[typeSlug]` | Browse, search, and filter items |
| `/collections`, `/collections/[id]` | Browse collections and their items |
| `/items/[typeSlug]?item=[id]` | Open a shareable-within-the-account drawer URL |
| `/settings/billing` | Upgrade and manage subscriptions |
| `/api/auth/[...nextauth]` | Auth.js handlers |
| `/api/uploads/init`, `/api/uploads/complete` | Authorize and finalize an attachment |
| `/api/items/[id]/ai`, `/api/export` | Run an AI action or generate an export |
| `/api/webhooks/stripe` | Synchronize subscription state |

## 🧱 Data model

```mermaid
erDiagram
    USER ||--o{ ITEM : owns
    USER ||--o{ COLLECTION : owns
    USER ||--o{ TAG : owns
    USER o|--o{ ITEM_TYPE : "owns custom types"
    ITEM_TYPE ||--o{ ITEM : classifies
    ITEM_TYPE o|--o{ COLLECTION : "defaults for"
    ITEM ||--o{ ITEM_COLLECTION : has
    COLLECTION ||--o{ ITEM_COLLECTION : contains
    ITEM ||--o{ ITEM_TAG : has
    TAG ||--o{ ITEM_TAG : labels
    ITEM ||--o| ATTACHMENT : has
    USER ||--o| BILLING_SUBSCRIPTION : has
```

The draft below covers application and billing models. Add the official Auth.js Prisma adapter models and their inverse relations on `User` during authentication setup. `passwordHash` is optional for OAuth-only accounts.

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

enum PayloadKind {
  TEXT
  URL
  FILE
}

model User {
  id               String               @id @default(cuid())
  name             String?
  email            String?              @unique
  emailVerified    DateTime?
  image            String?
  passwordHash     String?
  stripeCustomerId String?              @unique
  subscription     BillingSubscription?
  items            Item[]
  customTypes      ItemType[]
  collections      Collection[]
  tags             Tag[]
}

model ItemType {
  id                 String        @id @default(cuid())
  ownerId            String?
  owner              User?         @relation(fields: [ownerId], references: [id], onDelete: Restrict)
  slug               String
  name               String
  icon               String
  color              String
  payloadKind        PayloadKind
  items              Item[]
  defaultCollections Collection[]

  @@unique([ownerId, slug])
}

model Item {
  id          String           @id @default(cuid())
  ownerId     String
  owner       User             @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  itemTypeId  String
  itemType    ItemType         @relation(fields: [itemTypeId], references: [id], onDelete: Restrict)
  title       String
  description String?
  content     String?
  url         String?
  language    String?
  attachment  Attachment?
  isFavorite  Boolean          @default(false)
  isPinned    Boolean          @default(false)
  lastUsedAt  DateTime?
  createdAt   DateTime         @default(now())
  updatedAt   DateTime         @updatedAt
  collections ItemCollection[]
  tags        ItemTag[]

  @@unique([ownerId, id])
  @@index([ownerId, itemTypeId, updatedAt])
  @@index([ownerId, updatedAt])
  @@index([ownerId, lastUsedAt])
}

model Attachment {
  itemId           String   @id
  item             Item     @relation(fields: [itemId], references: [id], onDelete: Cascade)
  objectKey        String   @unique
  originalFilename String
  mediaType        String
  sizeBytes        BigInt
  createdAt        DateTime @default(now())
}

model Collection {
  id            String           @id @default(cuid())
  ownerId       String
  owner         User             @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  name          String
  description   String?
  isFavorite    Boolean          @default(false)
  defaultTypeId String?
  defaultType   ItemType?        @relation(fields: [defaultTypeId], references: [id], onDelete: SetNull)
  items         ItemCollection[]
  createdAt     DateTime         @default(now())
  updatedAt     DateTime         @updatedAt

  @@unique([ownerId, id])
  @@index([ownerId, updatedAt])
}

model ItemCollection {
  ownerId      String
  itemId       String
  collectionId String
  addedAt      DateTime @default(now())
  item         Item     @relation(fields: [ownerId, itemId], references: [ownerId, id], onDelete: Cascade)
  collection   Collection @relation(fields: [ownerId, collectionId], references: [ownerId, id], onDelete: Cascade)

  @@id([ownerId, itemId, collectionId])
  @@index([ownerId, collectionId, addedAt])
}

model Tag {
  id             String    @id @default(cuid())
  ownerId        String
  owner          User      @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  name           String
  normalizedName String
  items          ItemTag[]

  @@unique([ownerId, id])
  @@unique([ownerId, normalizedName])
}

model ItemTag {
  ownerId String
  itemId  String
  tagId   String
  item    Item   @relation(fields: [ownerId, itemId], references: [ownerId, id], onDelete: Cascade)
  tag     Tag    @relation(fields: [ownerId, tagId], references: [ownerId, id], onDelete: Cascade)

  @@id([ownerId, itemId, tagId])
  @@index([ownerId, tagId])
}

model BillingSubscription {
  userId               String   @id
  user                 User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  stripeSubscriptionId String   @unique
  stripePriceId        String
  status               String
  updatedAt            DateTime @updatedAt
}

model StripeWebhookEvent {
  id          String   @id
  processedAt DateTime @default(now())
}
```

### Data rules

- Derive the owner from the authenticated session on every private read and write. Composite foreign keys on memberships and tag assignments enforce matching ownership inside PostgreSQL. For item types and collection defaults, the service accepts only system types or types owned by the same user.
- A null type owner marks a system type. Add a partial unique index on `ItemType.slug` for rows where `ownerId IS NULL` through a reviewed SQL migration. Reserve system slugs when creating custom types to avoid ambiguous URLs. Seed the seven built-ins with stable IDs in every environment.
- Validate the payload against the item's type in the write service. Text items require text, URL items require an HTTP(S) URL, and file items require a finalized attachment. Restrict image items to approved image formats. Make a custom type's payload kind immutable once it has items. Require reassignment or removal of its items before deletion.
- Normalize tag names before enforcing per-owner uniqueness. Serialize attachment sizes as decimal strings in JSON so `BigInt` values round-trip.
- Use Neon’s pooled connection for application queries and a direct connection for migration tooling. Configure the Prisma 7 CLI in `prisma.config.ts` and instantiate the client using a PostgreSQL driver adapter. The official release page lists Prisma ORM 7.10.1 as latest at review. Confirm the current 7.x release and pin the chosen patch at setup.
- **Every schema change goes through a committed migration.** Create and apply in development with `prisma migrate dev`. For custom SQL, generate with `--create-only`, review the SQL, then apply it in development. Apply committed migrations with `prisma migrate deploy` in staging and production. Never use `prisma db push` or run schema edits directly against the database.

## 🔐 Authentication, attachments, billing, and AI

**Authentication.** Use Auth.js v5 (`next-auth`) with GitHub OAuth and Credentials. Use JWT sessions for the Credentials flow and the Prisma adapter for OAuth account records. Implement email/password registration, verification, reset, password hashing, and sign-in rate limits in the app. Define an authenticated account-linking flow for a user who wants both sign-in methods.

**Attachments.** Use a private R2 bucket. Verify ownership and entitlement before issuing a short-lived upload URL. Upload to a temporary key and verify the object size and allowed file type before promoting it to a separate final key and linking it to the item. This keeps a reusable upload URL from rewriting the published attachment. Store the final object key and metadata in PostgreSQL and issue short-lived download URLs after checking ownership. Make completion idempotent, expire abandoned uploads, and queue object cleanup on deletion. Set bucket CORS for the application origin.

**Billing.** Use Stripe Checkout and the customer portal. Verify webhook signatures using the raw request body. Reconcile events with the current subscription state, use event IDs for deduplication, and update billing state and the processed event record atomically. Derive Pro access from the configured price IDs and eligible subscription statuses, with an explicit grace-period rule for payment failures. Before a paid launch, check Stripe onboarding for the business registration country. If the business is registered in Tunisia, treat jurisdiction support as an open dependency and confirm it against Stripe’s availability page.

**AI.** Start by evaluating `gpt-5-nano` via the Responses API, with the model ID configurable on the server. Check availability before launch because the model page marks the dated snapshot deprecated. Send only the selected item fields needed for the requested action. Show tag, summary, code explanation, and prompt rewrite results as suggestions. Apply edits only after user review. Validate structured responses, cap input and output sizes, and budget requests per account. Keep source text out of application logs. Code explanation treats snippets as text.

## 🚀 Delivery plan

| Phase | Build | Acceptance check |
| --- | --- | --- |
| 1. Core workspace | Auth, system types, item drawer, text and link items, Markdown, collections, tags | One item appears in two collections and is editable in either. Another account cannot read it or link it to its own collection. |
| 2. Retrieval and polish | Search, filters, favorites, pinning, Recently Used, text import, mobile layout | An imported snippet is searchable by text and tag. Copying it updates Recently Used. The drawer works with keyboard and touch. |
| 3. Pro capabilities | Entitlements, attachment workflow, AI actions, JSON and ZIP export | Concurrent Free writes respect quotas. A private attachment needs authorized access. Export preserves memberships and attachment mappings. |
| 4. Paid launch | Stripe Checkout and portal, webhook sync, downgrade behavior, quotas and support rules | Replayed or out-of-order events do not grant stale access. Downgrades preserve existing user data. |
| Later | Pro custom types, measured search improvements, optional Redis | Custom type slugs remain stable and user-scoped. |


## Design References
Refer to the screen below as a base a base ofthe dashboard ui.
it does not have to be exact use it as a reference.

- @context/screenshots/dashboard-ui-main.png
- @context/screenshots/dashboard-ui-drawer.png

## 📚 References

- [Next.js 16](https://nextjs.org/blog/next-16) · [React](https://react.dev/) · [Tailwind CSS v4](https://tailwindcss.com/blog/tailwindcss-v4) · [shadcn/ui](https://ui.shadcn.com/) · [Lucide icons](https://lucide.dev/icons/)
- [Prisma ORM 7](https://www.prisma.io/docs/orm/v7) · [Release notes](https://github.com/prisma/orm/releases) · [Migration workflows](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/development-and-production) · [Neon with Prisma](https://neon.com/docs/guides/prisma)
- [Auth.js Credentials](https://authjs.dev/getting-started/authentication/credentials) · [Auth.js Prisma adapter](https://authjs.dev/getting-started/adapters/prisma)
- [Cloudflare R2 presigned URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/) · [GPT-5 nano model](https://developers.openai.com/api/docs/models/gpt-5-nano)
- [Stripe subscription webhooks](https://docs.stripe.com/billing/subscriptions/webhooks) · [Stripe availability](https://stripe.com/global)
