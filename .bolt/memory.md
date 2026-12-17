# Project memory

## Product intent & audience

- Car wash / car care business website ("3B Car Wash") rebuilt as a full production storefront; original content (services, promise lines, testimonials) in business style.
- Tamil-speaking owner; site targets local car-care customers buying products and booking via WhatsApp checkout.
- Implemented features: `/products` catalog page, add-to-cart, cart-based checkout form (name, phone, email, address, notes), WhatsApp order handoff. Checkout works fully anonymous (no sign-in) — intentional.

## Brand personality & voice

- Professional, trustworthy car-care brand; clean, production-quality feel.
- Tamil/English mixed communication acceptable in user-facing follow-ups; website content in polished business English/Tamil mix.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons only; `@/` path alias.
- Catalog with categories, subcategory navigation, search, product cards showing name/price/description/size.
- Product data now sourced from a static JSON file (`src/data/products.json`) — 51 products across: car care chemicals (shampoos, polishes, degreasers, wax), spray bottles (3 sizes), microfiber towels (GSM grades/sizes), detailing brushes (sets + single). Each entry has name, price, description, size/unit, image URL.

## Decisions, constraints & rationale

- Product catalog migrated from database to local JSON file (user request) for instant load, no network calls. Supabase remains only for order creation: `createCustomerOrder` in catalog.ts validates prices/quantities server-side and is used by CartDrawer — keep it and `getSupabase` import even though catalog reads no longer hit the DB.
- Server-side order function requires anonymous access (security warning accepted intentionally so checkout works without sign-in).
- Build and lint pass after changes.
- Placeholder WhatsApp number in use — real number pending from owner.
- Scope of user's latest request: only products page data source change; other pages/UI unchanged.

## Open questions & assumptions

- Owner's real WhatsApp number pending; blocks functional WhatsApp delivery.
- Product images use stock photo URLs; owner may want real product photos later.
- Owner may want admin capability to edit products now that data is in JSON (unconfirmed; JSON edits require code change or a future admin UI).
- Assumed testimonials/promise copy representative of business; owner may revise.