# Project memory

## Product intent & audience

- Car wash / car care business website ("3B Car Wash") rebuilt as a full production storefront, using content from 3bcarwash.netlify.app as source material; original (not copied) data used for the new site.
- Users speak Tamil; site targets local car-care customers booking services and buying products.
- Required features (confirmed implemented):
  - `/products` catalog page with categories, subcategories, search, product/service cards with pricing.
  - Add-to-cart flow; cart-based checkout form (name, phone, email, address, notes).
  - On final submit, selected products + contact info sent as a preformatted WhatsApp message to the owner's number.
- End-to-end tested: checkout must work fully without sign-in; anonymous checkout is intentional.

## Brand personality & voice

- Professional, trustworthy car-care brand; clean, production-quality feel rather than templated.
- Tamil/English mixed communication is acceptable in user-facing follow-ups; website content in business style matching 3B Car Wash tone (services, promise lines, testimonials).

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons only (no extra UI packages unless requested).
- `@/` path alias for all project module imports.
- Includes: catalog with category/subcategory navigation, search, product cards showing pricing, cart + checkout form, WhatsApp order handoff.
- Content sections from original site: services, promise/value lines, testimonials.

## Decisions, constraints & rationale

- Backend: live database with catalog tables (3 categories, 6 subcategories, 6 seeded services) and a checkout/order function that validates prices and quantities server-side.
- Browser/database roles restricted to read-only for catalog tables; writes happen only via the server-side order function.
- Anonymous order function triggers a security warning — accepted intentionally because checkout must work without sign-in.
- Build, type check, and lint all pass; security review completed.
- Placeholder WhatsApp number in use — real number must be supplied by owner to make WhatsApp booking functional.

## Open questions & assumptions

- Owner's real WhatsApp number is unknown — pending from user; blocks fully functional WhatsApp order delivery.
- Assumed catalog can be extended (more categories/subcategories/products) via database; owner may want admin capability later (unconfirmed).
- Assumed content (testimonials, promise lines) is representative of the business; owner may want to revise copy.