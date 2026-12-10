/*
# Tighten public catalog permissions

1. Modified Tables
- `product_categories` remains publicly readable but is no longer writable through the browser roles.
- `product_subcategories` remains publicly readable but is no longer writable through the browser roles.
- `products` remains publicly readable but is no longer writable through the browser roles.

2. Security
- Revoke INSERT, UPDATE, and DELETE from `anon` and `authenticated` on all catalog tables.
- Keep SELECT available because the storefront must display the catalog.
- Existing deny policies remain in place as a second protection layer.

3. Important Notes
- Product changes are intentionally not exposed to public visitors.
- Product availability and pricing remain server-controlled values used by checkout.
*/

REVOKE INSERT, UPDATE, DELETE ON public.product_categories, public.product_subcategories, public.products FROM anon, authenticated;
GRANT SELECT ON public.product_categories, public.product_subcategories, public.products TO anon, authenticated;
