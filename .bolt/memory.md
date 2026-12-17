# Project memory

## Product intent & audience

- Car wash / car care business website ("3B Car Wash") — production storefront; Tamil-speaking owner; targets local car-care customers.
- `/products` catalog page, add-to-cart, cart-based checkout form, WhatsApp order handoff; checkout fully anonymous (no sign-in) — intentional.
- Owner wants payments integrated before WhatsApp order handoff: order must be paid in full before the WhatsApp confirmation message is sent. Delivery fee of ₹50/kg based on total product weight of the order. Owner wants payment tracking (e.g., via Stripe dashboard). Testing to be done with a dummy/test account before switching to real credentials.

## Brand personality & voice

- Professional, trustworthy car-care brand; polished business English/Tamil mix acceptable in user-facing content.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias.
- Catalog with categories, subcategory navigation, search; product cards show name/price/description/size.
- 51 products in `src/data/products.json` across: car-care chemicals (shampoos, polishes, degreasers, wax), spray bottles (3 sizes), microfiber towels (GSM grades/sizes), detailing brushes (sets + single).
- Every product has a unique, relevant, attractive photo — no image reused. Category-appropriate action/context shots per variant.
- Checkout must clearly show order total + delivery fee before payment; payment step sits between order details and WhatsApp handoff.

## Decisions, constraints & rationale

- Catalog reads from local JSON (no network calls). Supabase used only for order creation via `createCustomerOrder` in catalog.ts (server-side price/quantity validation); keep it and `getSupabase` import even though product reads don't hit DB. Anonymous access required (security warning accepted intentionally).
- Build and lint pass after changes.
- Deployment: production target is Netlify at https://3bdoorstepcarwash.netlify.app/; owner pushes code to GitHub themselves. Deployment via Bolt Publish, manual `dist/` drag-and-drop, or GitHub-connected auto-deploy.
- Payment flow (planned): Stripe with test-mode secret key added as a secure project secret; per-product weight fields added to products.json; delivery fee = total weight × ₹50/kg; payment confirmation gates the WhatsApp message to owner; payment tracking via Stripe dashboard. Owner will use test card numbers for testing, then swap to live key. No keys, tokens, or card numbers stored in memory.
- Placeholder WhatsApp number in use — real number pending from owner.

## Open questions & assumptions

- Owner has not yet provided the Stripe test secret key — blocks starting payment implementation.
- Real WhatsApp number pending; blocks functional WhatsApp delivery.
- Product weights are assumed to be supplied/estimated by owner; actual per-unit weights unconfirmed.
- Current images are stock photos; owner may later supply real product photos.
- Owner may want admin capability to edit products (unconfirmed).
- Assumed testimonials/promise copy representative of business; owner may revise.
- Which deploy path owner ultimately used unconfirmed; production URL is fixed regardless.