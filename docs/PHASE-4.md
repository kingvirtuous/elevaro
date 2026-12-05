# ELEVARO — Phase 4 Implementation

## Scope Delivered

Phase 4 turns the Phase 3 storefront into a complete simulated commerce flow:

- Database-backed carts that survive refreshes and follow signed-in customers
- Guest carts that merge into the account cart on sign-in or registration
- Cart page with quantity controls, removal, clearing, and live totals
- Checkout with validated delivery details and simulated payment
- Server-side pricing and totals — client-submitted amounts are never trusted
- Persisted orders and order items with immutable purchase snapshots
- Order confirmation pages accessible by order number
- Customer order history at `/account/orders` and recent orders on `/account`
- Cart count in the desktop header and mobile navigation
- Add-to-cart actions on product cards, quick view, and product detail pages

The homepage catalogue remains curated from local data; commerce flows read live records from PostgreSQL.

## Data Model

Phase 4 adds four tables through the generated migration `drizzle/0001_mysterious_arclight.sql`.

| Table | Purpose |
| --- | --- |
| `carts` | One active cart per browser or account; `user_id` is unique when present |
| `cart_items` | Product lines with quantity, unique per cart and product |
| `orders` | Customer, delivery, totals, payment method/status, and order status |
| `order_items` | Immutable snapshot of name, brand, image, unit price, and quantity |

Key relationships:

- `cart_items.cart_id → carts.id` cascades on delete.
- `carts.user_id → users.id` sets null on delete, so guest carts remain valid.
- `order_items.order_id → orders.id` cascades on delete.
- `orders.user_id → users.id` sets null on delete; guest orders keep `user_id = null`.
- Product references use `onDelete: restrict` so historical order snapshots are never orphaned.

Money is stored as whole-naira integers. Order items snapshot the product details at purchase time so later catalogue edits do not rewrite past orders.

## Cart Architecture

- `src/lib/commerce/cookies.ts` owns the `elevaro_cart` httpOnly cookie (30 days, `sameSite=lax`, `Secure` when the configured origin is HTTPS).
- `src/lib/commerce/cart.ts` resolves the active cart, creates carts on demand, adds/updates/removes items, clears carts, and merges guest carts into account carts.
- The signed-in account cart is reused across browsers. On login or registration the guest cart is merged into it, combining quantities and capping each product at `MAX_ITEM_QUANTITY`.
- On logout the cart cookie is deleted, but the account cart stays in the database for the next sign-in.
- Cart totals are always recalculated from database prices. Client-submitted prices or totals are never accepted.

## Pricing & Shipping

Pure helpers live in `src/lib/commerce/totals.ts` and constants in `src/lib/commerce/constants.ts`.

- `SHIPPING_FLAT_RATE = ₦7,500`
- `FREE_SHIPPING_THRESHOLD = ₦500,000`
- `MAX_ITEM_QUANTITY = 10`

`calculateCartTotals` returns item count, subtotal, shipping, total, and the amount remaining for free delivery. The cart and checkout pages show a progress indicator toward free delivery.

## Checkout & Payments

- `src/lib/commerce/validation.ts` validates carts and checkout data with Zod.
- `src/app/checkout/actions.ts` re-reads the cart server-side, validates the form, creates the order in a database transaction, clears the cart items, revalidates the layout, and redirects to the confirmation page.
- Payment is **simulated**:
  - `card` → the order is stored as `paid` immediately.
  - `pay-on-delivery` → the order is stored as pending payment.
- No card details are collected, transmitted, or stored.
- A random, unguessable order number is generated in the form `ELV-YYYYMMDD-XXXXXX`.

## Order Access

- Signed-in owners can view their orders at `/orders/[orderNumber]` and in `/account/orders`.
- Guest orders are reachable through their unguessable order number. This is a deliberate demonstration convenience and a documented limitation.
- An order already attached to a different account is not viewable by another signed-in user.

## Server Actions

| Action | Location | Purpose |
| --- | --- | --- |
| `addToCartAction` | `src/app/cart/actions.ts` | Validate and add a product with a capped quantity |
| `updateCartItemAction` | `src/app/cart/actions.ts` | Set a cart line quantity (0 removes it) |
| `removeCartItemAction` | `src/app/cart/actions.ts` | Remove a cart line |
| `clearCartAction` | `src/app/cart/actions.ts` | Empty the active cart |
| `placeOrderAction` | `src/app/checkout/actions.ts` | Validate checkout and create the order |

All actions re-validate input with Zod and rely on database-backed prices.

## Routes

| Route | Rendering | Purpose |
| --- | --- | --- |
| `/cart` | Dynamic | Cart lines, quantity controls, totals, checkout entry |
| `/checkout` | Dynamic, requires a non-empty cart | Delivery form and simulated payment |
| `/orders/[orderNumber]` | Dynamic | Confirmation and order detail |
| `/account/orders` | Dynamic, protected | Full order history |
| `/account` | Dynamic, protected | Profile and recent orders |

`/checkout` redirects to `/cart` when the cart is empty.

## Components

- `src/components/cart/CartLineItem.tsx` — quantity controls and removal
- `src/components/cart/OrderTotals.tsx` — subtotal, delivery, total, free-shipping progress
- `src/components/checkout/CheckoutForm.tsx` — progressive-enhancement form with field errors and pending state
- `src/components/orders/OrderStatusBadge.tsx` — order and payment status badges
- `src/components/orders/OrderHistoryList.tsx` — reusable order history rows
- `src/components/products/AddToCartButton.tsx` — full and compact add-to-cart variants

The storefront header and mobile drawer show the live cart item count.

## Verification

- `npx tsc --noEmit` — passed.
- `npm run lint` — passed with no errors or warnings.
- `npm run build` — passed; all application routes remain dynamic to keep carts and sessions request-time, while `robots.txt` and `sitemap.xml` stay static.
- Headless Chrome QA against `next start` — all checks passed:
  - No horizontal overflow at 375, 768, 1280, and 1440 pixels across home, shop, cart, product, login, and register routes.
  - Product add-to-cart confirms success and updates the header cart badge.
  - Cart quantity increase and decrease controls update the line quantity.
  - Guest checkout validates the form, creates an order, and redirects to a valid order number.
  - Pay-on-delivery orders show pending payment; card orders show paid.
  - Registration creates an account, then checkout prefills the account name and email.
  - Signed-in orders appear in `/account/orders` and `/account`; guest orders do not leak into another account's history.
  - Mobile navigation exposes the cart link.
  - Zero console errors, failed network requests, or 4xx/5xx responses during the run.

## Known Limitations

- Payments are simulated; there is no payment provider integration.
- Guest orders are protected only by the unguessability of the order number.
- The cart cookie stores a raw cart identifier; signing it would be a sensible production hardening step.
- PGlite remains a single-connection embedded database suited to local demos, not horizontally scaled production.
- Inventory is not decremented on purchase, and order status is not managed by an admin UI yet.
- Email confirmations are not sent.
