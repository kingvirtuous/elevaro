# ELEVARO — Technology, Elevated.

ELEVARO is a premium electronics e-commerce storefront built as a phased portfolio project. It pairs a polished, responsive storefront with a real PostgreSQL data layer, Drizzle ORM, JSON APIs, and credential authentication for a Nigerian electronics retailer.

## Current Scope — Phase 3

Phases 1–3 deliver the brand foundation, landing page, navigable storefront, and a real backend.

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
- Route-specific SEO metadata, custom 404 page, and accessibility fundamentals

Not included (future phases):
- Cart persistence, checkout, payments, order management
- Admin dashboard, inventory/customer management
- Real newsletter/email delivery, AI shopping assistant

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Forms/Validation**: React Hook Form + Zod
- **Database**: PostgreSQL via PGlite (embedded, WebAssembly)
- **ORM**: Drizzle ORM + drizzle-kit
- **Auth**: scrypt password hashing + database-backed sessions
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

Optionally copy `.env.example` to `.env.local` to override the database directory or site origin.

### Database commands

```bash
npm run db:setup     # Apply migrations and seed without starting Next.js
npm run db:generate  # Generate a migration after schema changes
npm run db:push      # Push schema directly (prototype-only)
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
| `/account` | Protected account overview |
| `/api/products` | Paginated and filterable product API |
| `/api/categories` | Category API |
| `/api/auth/session` | Current session API |
| `/api/newsletter` | Newsletter subscription API |
| `/api/health` | Database health check |

## Project Structure

```text
src/
  app/
    (auth)/             # Auth server actions
    account/            # Protected account page
    api/                # Product, category, auth, newsletter, health APIs
    login/              # Sign-in page
    register/           # Registration page
    shop/               # Full catalogue and category routes
    products/           # Product detail routes
    layout.tsx          # Global storefront shell and metadata
  components/
    auth/               # Auth shell and forms
    layout/             # Announcement bar, header, nav, footer, logo
    home/               # Homepage sections and client orchestration
    products/           # Product card, grid, quick view, detail view
    providers/          # Shared storefront search/quick-view state
    shop/               # Catalogue filters, sorting, category navigation
    ui/                 # Reusable UI primitives
  data/                 # Demo products, categories, site config (seed source)
  db/                   # Drizzle schema, PGlite client, seed pipeline
  lib/
    auth/               # Password, session, validation, and auth service
    db/                 # Database query layer
  types/                # TypeScript domain types
drizzle/                # Generated SQL migrations and metadata
scripts/                # Database setup script
docs/
  PRD.md
  PHASE-1.md
  PHASE-2.md
  PHASE-3.md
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
- **Newsletter form** with Zod validation, loading/success/error states, and persisted subscribers
- **NGN formatting** via `Intl.NumberFormat` (no float money math)

## Data & Content Notes

- Product prices, ratings, review counts, and availability are **illustrative demonstration data**.
- No real delivery guarantees, certifications, partnerships, or verified business claims are presented.
- External social links are placeholders.
- Product, category, and editorial imagery is stored locally under `public/images` for reliable, offline-safe rendering.
- PGlite stores local data under `.data/`, which is ignored by git. The catalogue is seeded from `src/data` on first run.

## Documentation

- `docs/PRD.md` — product requirements summary
- `docs/PHASE-1.md` — landing page implementation details
- `docs/PHASE-2.md` — storefront architecture, routes, and verification
- `docs/PHASE-3.md` — database, API, authentication, and verification

## Next Milestone

**Phase 4**: cart, checkout, payments, orders, and customer account commerce flows.
