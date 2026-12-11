# ELEVARO — Technology, Elevated.

ELEVARO is a premium electronics e-commerce web app for a Nigerian electronics retailer. It combines a polished storefront with a real PostgreSQL data layer, Drizzle ORM, JSON APIs, account authentication, cart and checkout flows, order history, and an admin console.

## What the app includes

- **Storefront**: responsive homepage, full catalogue (`/shop`), category pages (`/shop/[category]`), and product detail pages (`/products/[slug]`).
- **Product discovery**: URL-backed search, brand, availability, and sort filters; global search dialog; quick-view product modal.
- **Shopping flow**: persistent carts, quantity controls, server-calculated totals, free-shipping progress, and checkout with delivery details.
- **Orders**: simulated payments (card marked paid, pay-on-delivery marked pending), order confirmation pages, and customer order history.
- **Accounts**: registration, sign-in, protected account pages, email verification, and password reset.
- **Admin console**: dashboard, order fulfilment and payment updates, product/inventory management, and customer role management.
- **Platform**: embedded PostgreSQL (PGlite), Drizzle migrations/seeding, API routes, rate limiting, security headers, and NGN currency formatting.

## Tech stack

- **Framework**: Next.js 16 (App Router, Server Actions)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI/Forms**: Lucide React, React Hook Form, Zod
- **Database**: PostgreSQL (embedded PGlite locally; hosted Postgres in production)
- **ORM**: Drizzle ORM + drizzle-kit
- **Auth**: scrypt password hashing and database-backed sessions
- **Email**: Resend (optional; console fallback in development)
- **Linting**: ESLint (`eslint-config-next`)

## Getting started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On first run, the embedded database is created, migrated, and seeded automatically.

Optionally copy `.env.example` to `.env.local` to configure the database directory, site URL, or email delivery.

### Environment variables

```env
PGLITE_DATA_DIR=./.data/elevaro
DATABASE_URL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_EMAILS=
ADMIN_OWNER_EMAIL=
RESEND_API_KEY=
EMAIL_FROM="ELEVARO <no-reply@your-domain.com>"
```

- `DATABASE_URL` switches the app from the embedded PGlite database to a hosted PostgreSQL database. Leave it empty for local development.
- `NEXT_PUBLIC_SITE_URL` is used for secure cookies in HTTPS environments and for verification/reset links.
- `ADMIN_EMAILS` is a comma-separated allowlist of emails that are always administrators.
- `ADMIN_OWNER_EMAIL` is the primary administrator. It is always an admin and cannot be demoted from the console.
- If `RESEND_API_KEY` is not set, verification and password-reset links are logged to the server console (and shown as dev links in local flows).

## Database commands

```bash
npm run db:setup                 # Apply migrations and seed
npm run db:generate              # Generate a migration after schema changes
npm run db:push                  # Push schema directly (prototype-only)
npm run db:admin -- you@email.com  # Promote an existing account to admin
npm run db:studio                # Inspect the database with Drizzle Studio
```

## Admin access

### Option 1 — environment allowlist (recommended)

Set the owner and any additional admins in `.env.local` (or in your Vercel project settings):

```env
ADMIN_OWNER_EMAIL=you@example.com
ADMIN_EMAILS=you@example.com,teammate@example.com
```

Restart the app, then register or sign in with one of those emails. The account is promoted automatically — no command needed. Accounts stay administrators for as long as their email is in the allowlist, even if their stored role is changed.

### Option 2 — promotion script

```bash
npm run db:admin -- you@email.com
```

Register the account first, then run the command and sign in.

The `ADMIN_OWNER_EMAIL` account can never be demoted from the admin console, and accounts managed by `ADMIN_EMAILS` are locked to the admin role. The console also refuses to remove the last remaining administrator. Only signed-in admin users can access admin pages and admin actions; signed-in non-admin users receive a 404 for admin routes.

## Deploying to Vercel

The embedded PGlite database writes to the local filesystem, which is not persistent on Vercel. Deploy with a hosted PostgreSQL database instead (Neon, Supabase, or any Postgres provider).

1. **Create the database.** Create a project and copy its pooled PostgreSQL connection string (Neon's pooled URL contains `-pooler`).

2. **Apply migrations and seed** from your machine, pointing at the hosted database:

   ```bash
   # PowerShell
   $env:DATABASE_URL="postgresql://..."; npm run db:setup
   ```

   ```bash
   # macOS/Linux
   DATABASE_URL="postgresql://..." npm run db:setup
   ```

3. **Deploy the app.** Push the repository to GitHub and import it into Vercel. The Next.js build settings are detected automatically.

4. **Set environment variables** in the Vercel project:

   ```env
   DATABASE_URL=postgresql://...
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ADMIN_OWNER_EMAIL=you@example.com
   ADMIN_EMAILS=you@example.com
   RESEND_API_KEY=...
   EMAIL_FROM="ELEVARO <no-reply@your-domain.com>"
   ```

5. **Sign in.** Register or sign in with `ADMIN_OWNER_EMAIL`, then open `/admin`.

Notes:

- `NEXT_PUBLIC_SITE_URL` must be the real `https://` origin so session cookies are secure and verification/reset links work.
- Set `RESEND_API_KEY` in production; otherwise verification and password-reset emails are only logged to the server console.
- Do not run `npm run db:setup` as part of the Vercel build. Run it once before deploying, and run it again whenever you add migrations.
- Rate limiting is stored in memory, so each serverless instance has its own counter. Use a shared store such as Upstash Redis if you need strict global limits.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/shop` | Product catalogue with filters and sorting |
| `/shop/[category]` | Category catalogue |
| `/products/[slug]` | Product detail page |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/orders/[orderNumber]` | Order confirmation/detail |
| `/login` `/register` | Sign in / create account |
| `/forgot-password` `/reset-password` `/verify-email` | Password reset and email verification |
| `/account` `/account/orders` | Account and order history |
| `/admin` | Admin dashboard |
| `/admin/orders` | Order management |
| `/admin/products` | Product and inventory management |
| `/admin/customers` | Customer management |
| `/api/products` `/api/categories` `/api/auth/*` `/api/newsletter` `/api/health` | JSON/API endpoints |

## Project structure

```text
src/
  app/          # Routes, layouts, pages, API handlers, server actions
  components/   # UI, storefront, cart/checkout, auth, admin components
  data/         # Seed/source catalogue data
  db/           # Drizzle schema, DB client, seeding
  lib/          # Auth, commerce, catalog, admin, and data helpers
  types/        # Shared TypeScript types
drizzle/        # SQL migrations and metadata
scripts/        # DB setup and admin promotion scripts
public/images/  # Local product/category/editorial images
```

## Notes

- Product prices, ratings, review counts, and availability are demonstration data.
- Payments are simulated; no real card details are collected or charged.
- Product images can use local paths (`/images/products/...`) or `https://` image URLs.
- PGlite stores local data in `.data/` (git-ignored); hosted deployments use `DATABASE_URL`. Catalogue data is seeded from `src/data`.
- Rate limiting is in-memory and intended for single-instance use. Use a shared store for multi-instance production deployments.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```
