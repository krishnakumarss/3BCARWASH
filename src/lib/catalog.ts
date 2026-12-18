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
  weight_kg: number;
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

export const DELIVERY_RATE_PER_KG = 50;
export const MIN_DELIVERY_FEE = 50;
export const CART_SESSION_KEY = '3b_cart';

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export function calcDelivery(items: CartItem[]): number {
  if (items.length === 0) return 0;
  const totalKg = items.reduce((sum, item) => sum + item.product.weight_kg * item.quantity, 0);
  return Math.max(MIN_DELIVERY_FEE, Math.ceil(totalKg * DELIVERY_RATE_PER_KG));
}

export function saveCartToSession(items: CartItem[]): void {
  try {
    sessionStorage.setItem(CART_SESSION_KEY, JSON.stringify(items));
  } catch {
    // sessionStorage unavailable — silently ignore
  }
}

export function loadCartFromSession(): CartItem[] {
  try {
    const raw = sessionStorage.getItem(CART_SESSION_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function clearCartSession(): void {
  try {
    sessionStorage.removeItem(CART_SESSION_KEY);
  } catch {
    // ignore
  }
}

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
