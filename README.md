# ELEVARO — Technology, Elevated.

ELEVARO is a premium electronics e-commerce landing page built as a Phase 1 portfolio project. It showcases a polished, responsive storefront experience for a Nigerian electronics retailer, with demonstration catalogue data and frontend-only interactions.

## Phase 1 Scope

This phase implements the **project foundation and customer-facing landing page** only.

Included:
- Next.js App Router + TypeScript + Tailwind CSS foundation
- ELEVARO brand design system (light theme)
- Responsive premium homepage with all planned Phase 1 sections
- Local demonstration product/category data model
- Search dialog, category filtering, product quick view
- Newsletter frontend validation with demo-only submission feedback
- Basic SEO metadata and accessibility fundamentals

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

## Project Structure

```text
src/
  app/                 # App Router layout, page, global styles
  components/
    layout/            # Announcement bar, header, nav, footer, logo
    home/              # Homepage sections and client orchestration
    products/          # Product card and quick view
    ui/                # Reusable UI primitives (container, button, etc.)
  data/                # Demo products, categories, site config
  lib/                 # Formatting and search utilities
  types/               # TypeScript domain types
docs/
  PRD.md
  PHASE-1.md
public/
  images/              # Local image assets (if used)
```

## Key Phase 1 Features

- **Responsive navigation** with accessible mobile drawer
- **Search dialog** over local demo catalogue (name, brand, category, description)
- **Category filtering** with active state and clear filter
- **Product quick view** modal with demo specifications
- **Newsletter form** with Zod validation, loading/success/error states, and explicit demo notice
- **NGN formatting** via `Intl.NumberFormat` (no float money math)

## Data & Content Notes

- Product prices, ratings, review counts, and availability are **illustrative demonstration data**.
- No real delivery guarantees, certifications, partnerships, or verified business claims are presented.
- External social links are placeholders.
- Remote images are loaded from configured Unsplash sources for visual quality in Phase 1.

## Documentation

- `docs/PRD.md` — product requirements summary
- `docs/PHASE-1.md` — Phase 1 implementation details, decisions, and limitations

## Next Milestone

**Phase 2**: transition into complete storefront architecture (routing/catalog structure, reusable commerce primitives), followed by backend/database integration in later phases.