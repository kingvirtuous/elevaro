# ELEVARO — Technology, Elevated.

ELEVARO is a premium electronics e-commerce web app for a Nigerian electronics retailer. It combines a polished storefront with a real embedded PostgreSQL data layer, Drizzle ORM, JSON APIs, account authentication, cart and checkout flows, order history, and an admin console.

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
- **Database**: PostgreSQL via PGlite (embedded)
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
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
EMAIL_FROM="ELEVARO <no-reply@your-domain.com>"
```

- `NEXT_PUBLIC_SITE_URL` is used for secure cookies in HTTPS environments and for verification/reset links.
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

1. Register or sign in with a normal account.
2. Promote the account to admin:
   ```bash
   npm run db:admin -- you@email.com
   ```
3. Sign in and open `/admin` (or use the Admin link shown to admin users).

Only signed-in admin users can access admin pages and admin actions. Signed-in non-admin users receive a 404 for admin routes.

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
- PGlite stores local data in `.data/` (git-ignored). Catalogue data is seeded from `src/data`.
- Rate limiting is in-memory and intended for single-instance use.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```
