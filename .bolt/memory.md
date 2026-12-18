# Project memory

## Product intent & audience

- Car wash / car care business website ("3B Car Wash") — production storefront; Tamil-speaking owner; targets local car-care customers.
- `/products` catalog page, add-to-cart, cart panel, direct WhatsApp order handoff. Checkout is fully anonymous — intentional.
- Payment integration was cancelled by owner; the flow is direct WhatsApp with no payment step.
- Cart panel shows subtotal, total product weight, delivery fee (₹50/kg), and grand total before submission; WhatsApp message includes items, quantities, weights, fees, totals, and contact details; cart persists across refreshes until order is sent, then clears.

## Brand personality & voice

- Professional, trustworthy car-care brand; polished business English/Tamil mix acceptable in user-facing content.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias.
- Catalog with categories, subcategory navigation, search; product cards show name/price/description/size.
- 51 products in `src/data/products.json` across: car-care chemicals (shampoos, polishes, degreasers, wax), spray bottles (3 sizes), microfiber towels (GSM grades/sizes), detailing brushes (sets + single).
- Every product has a unique, relevant, attractive photo — no image reused. Category-appropriate action/context shots per variant.
- Cart/checkout UI must clearly present order total + delivery fee before handoff to WhatsApp.

## Decisions, constraints & rationale

- Catalog reads from local JSON (no network calls, no database). Supabase was fully removed, including the leftover `getSupabase`/`createCustomerOrder` code, per owner request. Earlier lesson: stale imports of removed modules caused a full blank-page crash — verify all imports after removing modules; build and lint must pass after changes.
- Delivery fee model: ₹50/kg × total product weight (weights per product kept in data).
- Deployment: production target is Netlify at https://3bdoorstepcarwash.netlify.app/; owner pushes code to GitHub themselves. Possible paths: Bolt Publish, manual `dist/` drag-and-drop, or GitHub-connected auto-deploy.
- Placeholder WhatsApp number in use — real number pending from owner.

## Open questions & assumptions

- Real WhatsApp number pending; blocks functional WhatsApp delivery.
- Product weights are assumed supplied/estimated by owner; actual per-unit weights unconfirmed.
- Current images are stock photos; owner may later supply real product photos.
- Owner may want admin capability to edit products (unconfirmed).
- Assumed testimonials/promise copy representative of business; owner may revise.
- Which deploy path owner ultimately used unconfirmed; production URL is fixed regardless.