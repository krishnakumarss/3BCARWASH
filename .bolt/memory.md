# Project memory

## Product intent & audience

- Car wash / car care business website ("3B Car Wash") — production storefront; Tamil-speaking owner; targets local car-care customers.
- `/products` catalog page, add-to-cart, cart panel, direct WhatsApp order handoff. Checkout is fully anonymous — intentional; payment integration cancelled by owner.
- Order form requires customer **email** (with format validation) and **delivery address** before the WhatsApp handoff; notes remain optional. WhatsApp message includes items, quantities, weights, delivery fee, grand total, plus customer email and address.
- Cart panel shows subtotal, total product weight, delivery fee, and grand total before submission; cart persists across refreshes until order is sent, then clears.

## Brand personality & voice

- Professional, trustworthy car-care brand; polished business English/Tamil mix acceptable in user-facing content.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias.
- Catalog with categories, subcategory navigation, search; product cards show name/price/description/size plus a delivery-fee hint.
- 51 products in `src/data/products.json` across: car-care chemicals (shampoos, polishes, degreasers, wax), spray bottles (3 sizes), microfiber towels (GSM grades/sizes), detailing brushes (sets + single).
- Every product has a unique, relevant photo — no image reused; category-appropriate action/context shots per variant.
- Checkout UI must clearly present order total + delivery fee and surface inline validation errors (required email/address) before WhatsApp handoff.

## Decisions, constraints & rationale

- Catalog reads from local JSON (no network calls, no database). Supabase fully removed, including leftover `getSupabase`/`createCustomerOrder` code, per owner request. Earlier lesson: stale imports of removed modules caused a blank-page crash — verify all imports after removing modules; build and lint must pass after changes.
- Delivery fee model: ₹50/kg × total product weight, with a **₹50 minimum charge** (owner request) so lightweight gram-level items don't produce near-zero fees. Applied in cart totals, per-product delivery hints, and the WhatsApp message breakdown ("Delivery (₹50/kg, min ₹50)" plus explanatory note under totals).
- Deployment: Netlify at https://3bdoorstepcarwash.netlify.app/; owner pushes to GitHub themselves; exact deploy path unconfirmed.
- Placeholder WhatsApp number in use — real number pending from owner.

## Open questions & assumptions

- Real WhatsApp number pending; blocks functional WhatsApp delivery.
- Product weights assumed supplied/estimated by owner; unconfirmed.
- Current images are stock photos; owner may later supply real product photos.
- Owner may want admin capability to edit products (unconfirmed).
- Whether collected customer emails/addresses need any storage or are WhatsApp-only is unresolved (currently WhatsApp-only, no persistence).
- Assumed testimonials/promise copy representative of business; owner may revise.