This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open the [dashboard](http://localhost:3000/dashboard) in your browser.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

### Test the dashboard on another device

Set `DEVHUB_DEV_HOSTNAME` in `.env.development.local` to your computer's LAN IP or hostname. Use the hostname alone, without a scheme or port. Restart the dev server, then open `/dashboard` on the same host and port from the other device.

## Database setup

DevHub uses Prisma 7 with Neon PostgreSQL. Use Node.js 20.19 or later on the 20 line, 22.12 or later on the 22 line, or Node.js 24 or later. Copy `.env.example` to `.env.local` and fill in both URLs from the same Neon development branch. [Prisma 7 upgrade guide](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7) · [Neon connection guide](https://neon.com/docs/guides/prisma)

| Variable | Neon connection | Used by |
| --- | --- | --- |
| `DATABASE_URL` | Pooled, with `-pooler` in the host | The server-side Prisma client using `PrismaPg` over PostgreSQL TCP |
| `DIRECT_URL` | Direct, with connection pooling off | Prisma Migrate and the system item type seed |

Run `npm ci` to install dependencies and generate the client at `src/generated/prisma`. Apply migrations and seed the seven built-in item types with the following commands.

```bash
npx prisma migrate dev
npx prisma db seed
npx prisma migrate status
```

Run `npx prisma db seed -- --demo` to populate the dashboard collections in development. To preview this seeded data with `npm start`, set `DEVHUB_DEMO_COLLECTIONS=true` in the preview environment and point it at the seeded development database.

After schema changes, create and review a migration with `prisma migrate dev` and refresh the generated client with `npm run db:generate`. Prisma 7 runs generation and seeding as separate steps. For custom SQL, start with `prisma migrate dev --create-only`, review the SQL, then apply it in development. [Prisma Migrate workflow](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/development-and-production)

For production, provide both URLs for the production Neon branch through your deployment environment. Run `npx prisma migrate deploy` and `npx prisma db seed` in the release step before starting the app. The seed uses stable IDs and can be run again.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
