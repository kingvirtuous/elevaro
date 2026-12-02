# ELEVARO — Technology, Elevated.

ELEVARO is a premium electronics e-commerce storefront built as a phased portfolio project. It showcases a polished, responsive experience for a Nigerian electronics retailer, using demonstration catalogue data and frontend-only interactions.

## Current Scope — Phase 2

Phases 1 and 2 deliver the brand foundation, landing page, and a navigable frontend storefront.

Included:
- Next.js App Router + TypeScript + Tailwind CSS foundation
- ELEVARO brand design system (light theme)
- Responsive premium homepage
- Full shop catalogue at `/shop`
- Six category catalogues at `/shop/[category]`
- Product detail pages at `/products/[slug]`
- URL-backed search, brand, availability, and sort filtering
- Global search and quick view via a shared storefront provider
- Newsletter frontend validation with demo-only submission feedback
- Route-specific SEO metadata, custom 404 page, and accessibility fundamentals

Not included (future phases):
- Backend/API, database, auth, cart persistence, checkout, payments
- Admin dashboard, order/inventory/customer management
- Real newsletter/email delivery, AI shopping assistant

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Forms/Validation**: React Hook Form + Zod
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

Open [http://localhost:3000](http://localhost:3000).

### Quality checks

```bash
npm run lint
npm run build
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page and curated collections |
| `/shop` | Full catalogue with filters and sorting |
| `/shop/phones-tablets` | Category catalogue example |
| `/products/apple-iphone-16-pro` | Product detail example |

## Project Structure

```text
src/
  app/
    shop/               # Full catalogue and category routes
    products/           # Product detail routes
    layout.tsx          # Global storefront shell and metadata
  components/
    layout/             # Announcement bar, header, nav, footer, logo
    home/               # Homepage sections and client orchestration
    products/           # Product card, grid, quick view, detail view
    providers/          # Shared storefront search/quick-view state
    shop/               # Catalogue filters, sorting, category navigation
    ui/                 # Reusable UI primitives
  data/                 # Demo products, categories, site config
  lib/                  # Catalogue, formatting, and search utilities
  types/                # TypeScript domain types
docs/
  PRD.md
  PHASE-1.md
  PHASE-2.md
public/
  images/               # Local product, category, and editorial imagery
```

## Key Features

- **Responsive navigation** with accessible mobile drawer and active route states
- **Catalogue filtering** by keyword, brand, availability, category, and sort
- **Shareable catalogue URLs** for filtered and sorted views
- **Product detail pages** with specifications, related products, and demo disclosures
- **Global search dialog** over the local demo catalogue with full-shop result links
- **Quick view** over product cards, with links into the full product experience
- **Newsletter form** with Zod validation, loading/success/error states, and explicit demo notice
- **NGN formatting** via `Intl.NumberFormat` (no float money math)

## Data & Content Notes

- Product prices, ratings, review counts, and availability are **illustrative demonstration data**.
- No real delivery guarantees, certifications, partnerships, or verified business claims are presented.
- External social links are placeholders.
- Product, category, and editorial imagery is stored locally under `public/images` for reliable, offline-safe rendering.

## Documentation

- `docs/PRD.md` — product requirements summary
- `docs/PHASE-1.md` — landing page implementation details
- `docs/PHASE-2.md` — storefront architecture, routes, and verification

## Next Milestone

**Phase 3**: backend API, PostgreSQL, Drizzle ORM, and authentication, followed by commerce flows in later phases.
