# Project memory

## Product intent & audience

- Car wash / car care business website ("3B Car Wash") — production storefront; Tamil-speaking owner; targets local car-care customers.
- `/products` catalog page, add-to-cart, cart-based checkout form, WhatsApp order handoff; checkout fully anonymous (no sign-in) — intentional.

## Brand personality & voice

- Professional, trustworthy car-care brand; polished business English/Tamil mix acceptable in user-facing content.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias.
- Catalog with categories, subcategory navigation, search; product cards show name/price/description/size.
- 51 products in `src/data/products.json` across: car-care chemicals (shampoos, polishes, degreasers, wax), spray bottles (3 sizes), microfiber towels (GSM grades/sizes), detailing brushes (sets + single).
- Images: every product now has its own unique, relevant, attractive photo — no image reused across catalog. Mapping approach: category-appropriate action/context shots per product variant (e.g. foam/pressure wash shots per shampoo, engine close-ups for degreaser, tyre shine for tyre polish, interior cabin shots for dashboard polish, buffing close-ups for wax, plush fabric shots matched to towel GSM, window-cleaning shot for glass towel, varied brush-cleaning shots for brushes).

## Decisions, constraints & rationale

- Catalog reads from local JSON (no network calls). Supabase used only for order creation via `createCustomerOrder` in catalog.ts (server-side price/quantity validation); keep it and `getSupabase` import even though product reads don't hit DB. Anonymous access required (security warning accepted intentionally).
- Owner confirmed product data/structure is fine; latest scope was images only — ensure each product has a distinct relevant image; no other pages/UI changed.
- Build and lint pass after changes.
- Placeholder WhatsApp number in use — real number pending from owner. Do not store actual credentials or contact values in memory.

## Open questions & assumptions

- Real WhatsApp number pending; blocks functional WhatsApp delivery.
- Current images are sourced stock photos; owner may later supply real product photos.
- Owner may want admin capability to edit products (unconfirmed; JSON edits require code change or future admin UI).
- Assumed testimonials/promise copy representative of business; owner may revise.