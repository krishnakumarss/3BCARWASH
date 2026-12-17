import { getSupabase } from '@/lib/supabase';
import catalogJson from '@/data/products.json';

export type CatalogCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
};

export type CatalogSubcategory = {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
};

export type CatalogProduct = {
  id: string;
  category_id: string;
  subcategory_id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  unit_label: string;
  image_url: string;
  is_featured: boolean;
  sort_order: number;
  categoryName: string;
  subcategoryName: string;
};

export type CatalogData = {
  categories: CatalogCategory[];
  subcategories: CatalogSubcategory[];
  products: CatalogProduct[];
};

export type CartItem = {
  product: CatalogProduct;
  quantity: number;
};

export type CustomerOrderInput = {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  items: CartItem[];
};

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export async function fetchCatalog(): Promise<CatalogData> {
  const categories = catalogJson.categories as CatalogCategory[];
  const subcategories = catalogJson.subcategories as CatalogSubcategory[];
  const categoryById = new Map(categories.map((c) => [c.id, c.name]));
  const subcategoryById = new Map(subcategories.map((s) => [s.id, s.name]));

  const products = (catalogJson.products as Omit<CatalogProduct, 'categoryName' | 'subcategoryName'>[]).map((product) => ({
    ...product,
    categoryName: categoryById.get(product.category_id) ?? '',
    subcategoryName: subcategoryById.get(product.subcategory_id) ?? '',
  }));

  return { categories, subcategories, products };
}

export async function createCustomerOrder(input: CustomerOrderInput): Promise<string> {
  const supabase = getSupabase();
  const { data, error } = await supabase.rpc('create_customer_order', {
    p_customer_name: input.customerName.trim(),
    p_phone: input.phone.trim(),
    p_email: input.email.trim(),
    p_address: input.address.trim(),
    p_notes: input.notes.trim(),
    p_items: input.items.map(({ product, quantity }) => ({
      product_id: product.id,
      quantity,
    })),
  });

  if (error || typeof data !== 'string') {
    throw new Error('We could not save your booking. Please try again.');
  }

  return data;
}
