# ELEVARO — Technology, Elevated.

ELEVARO is a premium electronics e-commerce storefront built as a phased portfolio project. It pairs a polished, responsive storefront with a real PostgreSQL data layer, Drizzle ORM, JSON APIs, and credential authentication for a Nigerian electronics retailer.

## Current Scope — Phase 5

Phases 1–5 deliver the brand foundation, landing page, navigable storefront, a real backend, a complete simulated commerce flow, and production-ready operations tooling.

Included:
- Next.js App Router + TypeScript + Tailwind CSS foundation
- ELEVARO brand design system (light theme)
- Responsive premium homepage
- Full shop catalogue at `/shop`
- Six category catalogues at `/shop/[category]`
- Product detail pages at `/products/[slug]`
- URL-backed search, brand, availability, and sort filtering
- Global search and quick view via a shared storefront provider
- Embedded PostgreSQL with Drizzle ORM schema, migrations, and seeding
- Database-backed catalogue queries for shop, category, and product routes
- REST API for products, categories, authentication, newsletter, and health
- Account registration, sign-in, sessions, and a protected `/account` page
- Persisted newsletter subscriptions
- Database-backed carts with guest and account cart merging
- Cart page with quantity controls and server-calculated totals
- Checkout with validated delivery details and simulated payment
- Persisted orders, order confirmation pages, and customer order history
- Cart counts in the desktop header and mobile navigation
- Admin console for sales, orders, inventory, and customer management
- Inventory-aware checkout with stock reservation and oversell protection
- Order fulfilment tooling with stock-safe cancellation and reopening
- Email verification and password reset with single-use hashed tokens
- In-memory rate limiting for auth, newsletter, and checkout endpoints
- Security headers and the `X-Powered-By` header disabled
- Route-specific SEO metadata, custom 404 page, and accessibility fundamentals

Not included (future phases):
- Real payment gateway integration and an AI shopping assistant
- A distributed rate-limit store and full Content Security Policy

## Tech Stack

- **Framework**: Next.js 16 (App Router, Server Actions)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Forms/Validation**: React Hook Form + Zod
- **Database**: PostgreSQL via PGlite (embedded, WebAssembly)
- **ORM**: Drizzle ORM + drizzle-kit
- **Auth**: scrypt password hashing + database-backed sessions
- **Email**: Resend (optional) with console fallback in development
- **Linting**: ESLint (`eslint-config-next`)

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm

### Install

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The embedded database is created, migrated, and seeded automatically on first use.

Optionally copy `.env.example` to `.env.local` to override the database directory, site origin, or add a Resend API key for transactional email.

### Database commands

```bash
npm run db:setup     # Apply migrations and seed without starting Next.js
npm run db:generate  # Generate a migration after schema changes
npm run db:push      # Push schema directly (prototype-only)
npm run db:admin -- you@example.com  # Promote an existing account to admin
npm run db:studio    # Inspect the database with Drizzle Studio
```

### Quality checks

```bash
npm run lint
npm run build
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page and curated collections |
| `/shop` | Full database-backed catalogue with filters and sorting |
| `/shop/phones-tablets` | Category catalogue example |
| `/products/apple-iphone-16-pro` | Product detail example |
| `/login` | Sign in |
| `/register` | Create an account |
| `/forgot-password` | Request a password reset link |
| `/reset-password` | Choose a new password with a reset token |
| `/verify-email` | Confirm an email address |
| `/cart` | Cart lines, quantity controls, and totals |
| `/checkout` | Delivery details and simulated payment |
| `/orders/[orderNumber]` | Order confirmation and detail |
| `/account` | Protected account overview with recent orders |
| `/account/orders` | Protected order history |
| `/admin` | Protected admin dashboard |
| `/admin/orders` | Protected order fulfilment list |
| `/admin/products` | Protected inventory management |
| `/admin/customers` | Protected customer management |
| `/api/products` | Paginated and filterable product API |
| `/api/categories` | Category API |
| `/api/auth/session` | Current session API |
| `/api/newsletter` | Newsletter subscription API |
| `/api/health` | Database health check |

## Project Structure

```text
src/
  app/
    (auth)/             # Auth pages and server actions
    account/            # Protected account and order history
    admin/              # Admin dashboard, orders, products, customers
    cart/               # Cart page and cart server actions
    checkout/           # Checkout page and order server action
    orders/             # Order confirmation and detail routes
    api/                # Product, category, auth, newsletter, health APIs
    login/              # Sign-in page
    register/           # Registration page
    shop/               # Full catalogue and category routes
    products/           # Product detail routes
    layout.tsx          # Global storefront shell and metadata
  components/
    admin/              # Admin navigation, product form, order controls
    auth/               # Auth shell, forms, reset and verification
    cart/               # Cart line items and order totals
    checkout/           # Checkout form
    orders/             # Order status badges and history list
    layout/             # Welcome modal, header, nav, footer, logo
    home/               # Homepage sections and client orchestration
    products/           # Product card, grid, quick view, detail, add to cart
    providers/          # Shared storefront search/quick-view state
    shop/               # Catalogue filters, sorting, category navigation
    ui/                 # Reusable UI primitives
  data/                 # Demo products, categories, site config (seed source)
  db/                   # Drizzle schema, PGlite client, seed pipeline
  lib/
    admin/              # Admin form state and product validation
    auth/               # Password, session, tokens, verification, admin guards
    commerce/           # Cart, order, totals, cookies, and checkout validation
    db/                 # Database query layer
  types/                # TypeScript domain types
drizzle/                # Generated SQL migrations and metadata
scripts/                # Database setup and admin promotion scripts
docs/
  PRD.md
  PHASE-1.md
  PHASE-2.md
  PHASE-3.md
  PHASE-4.md
  PHASE-5.md
public/
  images/               # Local product, category, and editorial imagery
```

## Key Features

- **Responsive navigation** with accessible mobile drawer, active route states, and account access
- **Catalogue filtering** by keyword, brand, availability, category, and sort
- **Shareable catalogue URLs** for filtered and sorted views
- **Database-backed catalogue** for shop, category, and product routes
- **Product detail pages** with specifications, related products, and demo disclosures
- **Global search dialog** over the demo catalogue with full-shop result links
- **Quick view** over product cards, with links into the full product experience
- **Authentication** with scrypt password hashing, httpOnly session cookies, and protected account pages
- **Persistent carts** with guest carts that merge into the account cart on sign-in
- **Server-priced cart and checkout** with quantity controls, free-shipping progress, and no client-trusted totals
- **Simulated checkout** supporting card (marked paid) and pay-on-delivery (payment pending)
- **Order history** with confirmation pages, immutable purchase snapshots, and protected customer history
- **Admin console** for revenue, orders, inventory, and customers, guarded in pages and actions
- **Inventory-aware checkout** that reserves stock, blocks oversells, and restores stock on cancellation
- **Email verification and password reset** with hashed single-use tokens and session invalidation
- **Rate limiting** on auth, newsletter, and checkout to blunt brute-force and spam
- **Security headers** applied globally with the framework signature header disabled
- **Newsletter form** with Zod validation, loading/success/error states, and persisted subscribers
- **NGN formatting** via `Intl.NumberFormat` (no float money math)

## Data & Content Notes

- Product prices, ratings, review counts, and availability are **illustrative demonstration data**.
- No real delivery guarantees, certifications, partnerships, or verified business claims are presented.
- Payments are simulated; no card details are collected and no real charge is made.
- Email delivery requires a Resend API key; without one, verification and reset links are logged for development.
- Rate limiting is process-local and suited to single-instance deployments.
- External social links are placeholders.
- Product, category, and editorial imagery is stored locally under `public/images` for reliable, offline-safe rendering.
- PGlite stores local data under `.data/`, which is ignored by git. The catalogue is seeded from `src/data` on first run.

## Documentation

- `docs/PRD.md` — product requirements summary
- `docs/PHASE-1.md` — landing page implementation details
- `docs/PHASE-2.md` — storefront architecture, routes, and verification
- `docs/PHASE-3.md` — database, API, authentication, and verification
- `docs/PHASE-4.md` — cart, checkout, simulated payments, and order history
- `docs/PHASE-5.md` — admin console, inventory, fulfilment, and production hardening

## Next Milestone

**Future work**: real payment gateway integration, an AI shopping assistant, a distributed rate-limit store, and a finalized Content Security Policy.
