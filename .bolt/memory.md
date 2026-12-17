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
- Every product has a unique, relevant, attractive photo — no image reused. Mapping approach: category-appropriate action/context shots per variant (foam/pressure wash per shampoo, engine close-ups for degreaser, tyre shine for tyre polish, interior cabin shots for dashboard polish, buffing close-ups for wax, plush fabric shots matched to towel GSM, window-cleaning shot for glass towel, varied brush shots).

## Decisions, constraints & rationale

- Catalog reads from local JSON (no network calls). Supabase used only for order creation via `createCustomerOrder` in catalog.ts (server-side price/quantity validation); keep it and `getSupabase` import even though product reads don't hit DB. Anonymous access required (security warning accepted intentionally).
- Build and lint pass after changes.
- Deployment: owner's production target is Netlify at https://3bdoorstepcarwash.netlify.app/; owner pushes code to GitHub themselves. Environment cannot push to GitHub or deploy directly — guided owner via Bolt Publish, manual drag-and-drop of `dist/` build, or GitHub-connected auto-deploy options.
- Placeholder WhatsApp number in use — real number pending from owner. Do not store actual credentials, contact values, or URLs containing them in memory.

## Open questions & assumptions

- Real WhatsApp number pending; blocks functional WhatsApp delivery.
- Current images are stock photos; owner may later supply real product photos.
- Owner may want admin capability to edit products (unconfirmed; JSON edits require code change or future admin UI).
- Assumed testimonials/promise copy representative of business; owner may revise.
- Which deploy path owner ultimately used (Bolt Publish vs GitHub-connected Netlify) unconfirmed; production URL is fixed regardless.