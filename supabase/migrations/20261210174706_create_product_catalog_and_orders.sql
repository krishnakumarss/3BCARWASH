/*
# Create the 3B Car Wash product catalog and customer orders

1. New Tables
- `product_categories` stores public catalog categories such as Exterior Care and Interior Care.
- `product_subcategories` stores the category-specific filters shown on the product page.
- `products` stores the products/services customers can add to the cart, including the server-owned price.
- `customer_orders` stores the contact details and server-calculated total for a submitted enquiry.
- `customer_order_items` stores a snapshot of each selected product, quantity, and price.

2. Security
- Row level security is enabled on every table.
- Categories, subcategories, and available products are publicly readable.
- Catalog writes and direct order reads/writes are denied to browser roles.
- A narrowly scoped `create_customer_order` function is the only browser-callable write path for orders.
- The function validates customer details, validates product IDs and quantities, looks up prices from the database, calculates the total, and creates the order items atomically.

3. Important Notes
- This is a single-tenant storefront with no sign-in screen, so public catalog reads and anonymous checkout are intentional.
- Product prices are stored in INR and are never trusted from the browser.
- Product rows are not deleted by this change; availability is controlled with `is_available`.
- The WhatsApp message is opened by the browser after the order is saved, so the customer still confirms the message before sending it.
*/

CREATE TABLE IF NOT EXISTS public.product_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.product_subcategories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.product_categories(id) ON DELETE RESTRICT,
  name text NOT NULL,
  slug text NOT NULL,
  description text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (category_id, slug)
);

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.product_categories(id) ON DELETE RESTRICT,
  subcategory_id uuid NOT NULL REFERENCES public.product_subcategories(id) ON DELETE RESTRICT,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  unit_label text NOT NULL DEFAULT 'per service',
  image_url text NOT NULL DEFAULT '',
  is_featured boolean NOT NULL DEFAULT false,
  is_available boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.customer_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  total numeric(10,2) NOT NULL DEFAULT 0 CHECK (total >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.customer_order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.customer_orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  product_name text NOT NULL,
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  unit_price numeric(10,2) NOT NULL CHECK (unit_price >= 0),
  line_total numeric(10,2) NOT NULL CHECK (line_total >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS product_subcategories_category_id_idx ON public.product_subcategories(category_id);
CREATE INDEX IF NOT EXISTS products_category_id_idx ON public.products(category_id);
CREATE INDEX IF NOT EXISTS products_subcategory_id_idx ON public.products(subcategory_id);
CREATE INDEX IF NOT EXISTS products_available_sort_idx ON public.products(is_available, sort_order);
CREATE INDEX IF NOT EXISTS customer_order_items_order_id_idx ON public.customer_order_items(order_id);

ALTER TABLE public.product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_order_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.product_categories, public.product_subcategories, public.products TO anon, authenticated;
REVOKE ALL ON public.customer_orders, public.customer_order_items FROM anon, authenticated;

DROP POLICY IF EXISTS "Public can read product categories" ON public.product_categories;
CREATE POLICY "Public can read product categories" ON public.product_categories FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Catalog category inserts are denied" ON public.product_categories;
CREATE POLICY "Catalog category inserts are denied" ON public.product_categories FOR INSERT TO anon, authenticated WITH CHECK (false);
DROP POLICY IF EXISTS "Catalog category updates are denied" ON public.product_categories;
CREATE POLICY "Catalog category updates are denied" ON public.product_categories FOR UPDATE TO anon, authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "Catalog category deletes are denied" ON public.product_categories;
CREATE POLICY "Catalog category deletes are denied" ON public.product_categories FOR DELETE TO anon, authenticated USING (false);

DROP POLICY IF EXISTS "Public can read product subcategories" ON public.product_subcategories;
CREATE POLICY "Public can read product subcategories" ON public.product_subcategories FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Catalog subcategory inserts are denied" ON public.product_subcategories;
CREATE POLICY "Catalog subcategory inserts are denied" ON public.product_subcategories FOR INSERT TO anon, authenticated WITH CHECK (false);
DROP POLICY IF EXISTS "Catalog subcategory updates are denied" ON public.product_subcategories;
CREATE POLICY "Catalog subcategory updates are denied" ON public.product_subcategories FOR UPDATE TO anon, authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "Catalog subcategory deletes are denied" ON public.product_subcategories;
CREATE POLICY "Catalog subcategory deletes are denied" ON public.product_subcategories FOR DELETE TO anon, authenticated USING (false);

DROP POLICY IF EXISTS "Public can read available products" ON public.products;
CREATE POLICY "Public can read available products" ON public.products FOR SELECT TO anon, authenticated USING (is_available = true);
DROP POLICY IF EXISTS "Catalog product inserts are denied" ON public.products;
CREATE POLICY "Catalog product inserts are denied" ON public.products FOR INSERT TO anon, authenticated WITH CHECK (false);
DROP POLICY IF EXISTS "Catalog product updates are denied" ON public.products;
CREATE POLICY "Catalog product updates are denied" ON public.products FOR UPDATE TO anon, authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "Catalog product deletes are denied" ON public.products;
CREATE POLICY "Catalog product deletes are denied" ON public.products FOR DELETE TO anon, authenticated USING (false);

DROP POLICY IF EXISTS "Direct order reads are denied" ON public.customer_orders;
CREATE POLICY "Direct order reads are denied" ON public.customer_orders FOR SELECT TO anon, authenticated USING (false);
DROP POLICY IF EXISTS "Direct order inserts are denied" ON public.customer_orders;
CREATE POLICY "Direct order inserts are denied" ON public.customer_orders FOR INSERT TO anon, authenticated WITH CHECK (false);
DROP POLICY IF EXISTS "Direct order updates are denied" ON public.customer_orders;
CREATE POLICY "Direct order updates are denied" ON public.customer_orders FOR UPDATE TO anon, authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "Direct order deletes are denied" ON public.customer_orders;
CREATE POLICY "Direct order deletes are denied" ON public.customer_orders FOR DELETE TO anon, authenticated USING (false);

DROP POLICY IF EXISTS "Direct order item reads are denied" ON public.customer_order_items;
CREATE POLICY "Direct order item reads are denied" ON public.customer_order_items FOR SELECT TO anon, authenticated USING (false);
DROP POLICY IF EXISTS "Direct order item inserts are denied" ON public.customer_order_items;
CREATE POLICY "Direct order item inserts are denied" ON public.customer_order_items FOR INSERT TO anon, authenticated WITH CHECK (false);
DROP POLICY IF EXISTS "Direct order item updates are denied" ON public.customer_order_items;
CREATE POLICY "Direct order item updates are denied" ON public.customer_order_items FOR UPDATE TO anon, authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "Direct order item deletes are denied" ON public.customer_order_items;
CREATE POLICY "Direct order item deletes are denied" ON public.customer_order_items FOR DELETE TO anon, authenticated USING (false);

INSERT INTO public.product_categories (name, slug, description, sort_order)
VALUES
  ('Exterior Care', 'exterior-care', 'Fresh exterior washes and paint-safe finishing services.', 1),
  ('Interior Care', 'interior-care', 'Deep cabin cleaning for a fresher, more comfortable drive.', 2),
  ('Detailing & Finish', 'detailing-finish', 'Premium restoration services for a complete showroom finish.', 3)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;

INSERT INTO public.product_subcategories (category_id, name, slug, description, sort_order)
SELECT c.id, data.name, data.slug, data.description, data.sort_order
FROM public.product_categories c
JOIN (VALUES
  ('exterior-care', 'Wash Plans', 'Everyday exterior care for a clean, glossy finish.', 'wash-plans', 1),
  ('exterior-care', 'Foam Wash', 'Thick, gentle foam that lifts dirt without scratching.', 'foam-wash', 2),
  ('interior-care', 'Cabin Cleaning', 'Dust, stains, and allergens removed from every surface.', 'cabin-cleaning', 1),
  ('interior-care', 'Shampoo Cleaning', 'A deeper clean for seats, carpets, and fabric surfaces.', 'shampoo-cleaning', 2),
  ('detailing-finish', 'Polishing', 'Restore gloss and clarity with careful machine polishing.', 'polishing', 1),
  ('detailing-finish', 'Full Detailing', 'Inside-and-out care for a complete transformation.', 'full-detailing', 2)
) AS data(category_slug, name, description, slug, sort_order) ON c.slug = data.category_slug
ON CONFLICT (category_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;

INSERT INTO public.products (category_id, subcategory_id, name, slug, description, price, unit_label, image_url, is_featured, sort_order)
SELECT c.id, s.id, data.name, data.slug, data.description, data.price, data.unit_label, data.image_url, data.is_featured, data.sort_order
FROM (VALUES
  ('exterior-care', 'wash-plans', 'Exterior Car Wash', 'exterior-car-wash', 'Get your car looking brand new with a careful exterior wash that removes dirt, grime, and road residue.', 499.00, 'per car', 'https://3bcarwash.netlify.app/img/carousel-1.jpg', true, 1),
  ('exterior-care', 'foam-wash', 'Foam Car Wash', 'foam-car-wash', 'A thick, gentle foam coat lifts away dirt safely for a spotless, smooth finish.', 399.00, 'per car', 'https://3bcarwash.netlify.app/img/carousel-3.jpg', true, 2),
  ('interior-care', 'cabin-cleaning', 'Interior Car Wash', 'interior-car-wash', 'Revitalize your cabin with detailed cleaning for seats, carpets, and surfaces.', 699.00, 'per car', 'https://3bcarwash.netlify.app/img/ab-image.jpg', true, 3),
  ('interior-care', 'shampoo-cleaning', 'Shampoo Car Wash', 'shampoo-car-wash', 'A deep, luxurious clean that lifts dirt and stains while leaving the cabin refreshed.', 899.00, 'per car', 'https://3bcarwash.netlify.app/img/bgcarwash.JPG', false, 4),
  ('detailing-finish', 'polishing', 'Car Polishing', 'car-polishing', 'Bring back a brilliant gloss with careful polishing that refreshes the paint finish.', 1499.00, 'per car', 'https://3bcarwash.netlify.app/img/carousel-1.jpg', true, 5),
  ('detailing-finish', 'full-detailing', 'Full Car Detailing', 'full-car-detailing', 'Our complete inside-and-out service for a clean, polished, and refreshed vehicle.', 2499.00, 'per car', 'https://3bcarwash.netlify.app/img/bgcarwash.JPG', true, 6)
) AS data(category_slug, subcategory_slug, name, slug, description, price, unit_label, image_url, is_featured, sort_order)
JOIN public.product_categories c ON c.slug = data.category_slug
JOIN public.product_subcategories s ON s.category_id = c.id AND s.slug = data.subcategory_slug
ON CONFLICT (slug) DO UPDATE SET
  category_id = EXCLUDED.category_id,
  subcategory_id = EXCLUDED.subcategory_id,
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  unit_label = EXCLUDED.unit_label,
  image_url = EXCLUDED.image_url,
  is_featured = EXCLUDED.is_featured,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

CREATE OR REPLACE FUNCTION public.create_customer_order(
  p_customer_name text,
  p_phone text,
  p_email text,
  p_address text,
  p_notes text,
  p_items jsonb
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_id uuid;
  v_item jsonb;
  v_product public.products%ROWTYPE;
  v_product_id uuid;
  v_quantity integer;
  v_total numeric(10,2) := 0;
  v_name text := btrim(coalesce(p_customer_name, ''));
  v_phone text := btrim(coalesce(p_phone, ''));
  v_email text := btrim(coalesce(p_email, ''));
  v_address text := btrim(coalesce(p_address, ''));
  v_notes text := btrim(coalesce(p_notes, ''));
BEGIN
  IF char_length(v_name) < 2 OR char_length(v_name) > 120 THEN
    RAISE EXCEPTION 'Invalid order details';
  END IF;
  IF char_length(v_phone) < 7 OR char_length(v_phone) > 30 THEN
    RAISE EXCEPTION 'Invalid order details';
  END IF;
  IF char_length(v_email) > 160 OR (v_email <> '' AND v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$') THEN
    RAISE EXCEPTION 'Invalid order details';
  END IF;
  IF char_length(v_address) > 300 OR char_length(v_notes) > 1000 THEN
    RAISE EXCEPTION 'Invalid order details';
  END IF;
  IF jsonb_typeof(p_items) <> 'array' OR jsonb_array_length(p_items) < 1 OR jsonb_array_length(p_items) > 50 THEN
    RAISE EXCEPTION 'Invalid order details';
  END IF;

  INSERT INTO public.customer_orders (customer_name, phone, email, address, notes)
  VALUES (v_name, v_phone, v_email, v_address, v_notes)
  RETURNING id INTO v_order_id;

  FOR v_item IN SELECT value FROM jsonb_array_elements(p_items)
  LOOP
    IF (v_item->>'product_id') !~ '^[0-9a-fA-F-]{36}$' OR (v_item->>'quantity') !~ '^[0-9]+$' THEN
      RAISE EXCEPTION 'Invalid order details';
    END IF;

    v_product_id := (v_item->>'product_id')::uuid;
    v_quantity := (v_item->>'quantity')::integer;

    IF v_quantity < 1 OR v_quantity > 20 THEN
      RAISE EXCEPTION 'Invalid order details';
    END IF;

    SELECT * INTO v_product
    FROM public.products
    WHERE id = v_product_id AND is_available = true;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Invalid order details';
    END IF;

    v_total := v_total + (v_product.price * v_quantity);

    INSERT INTO public.customer_order_items (order_id, product_id, product_name, quantity, unit_price, line_total)
    VALUES (v_order_id, v_product.id, v_product.name, v_quantity, v_product.price, v_product.price * v_quantity);
  END LOOP;

  UPDATE public.customer_orders SET total = v_total WHERE id = v_order_id;
  RETURN v_order_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.create_customer_order(text, text, text, text, text, jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_customer_order(text, text, text, text, text, jsonb) TO anon, authenticated;
