import { useEffect, useMemo, useState } from 'react';
import { Search, ShoppingBag, SlidersHorizontal, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import { fetchCatalog } from '@/lib/catalog';
import type { CatalogData, CatalogProduct, CartItem } from '@/lib/catalog';
import { Reveal } from '@/components/Reveal';

export default function ProductsPage() {
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categorySlug, setCategorySlug] = useState('all');
  const [subcategorySlug, setSubcategorySlug] = useState('all');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const loadCatalog = () => {
    setLoading(true);
    setError('');
    fetchCatalog()
      .then(setCatalog)
      .catch(() => setError('The product collection could not load right now. Please try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCatalog();
  }, []);

  const selectedCategory = catalog?.categories.find((category) => category.slug === categorySlug);
  const availableSubcategories = useMemo(
    () => catalog?.subcategories.filter((subcategory) => !selectedCategory || subcategory.category_id === selectedCategory.id) ?? [],
    [catalog, selectedCategory]
  );
  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (catalog?.products ?? []).filter((product) => {
      const matchesCategory = categorySlug === 'all' || product.category_id === selectedCategory?.id;
      const selectedSubcategory = catalog?.subcategories.find((subcategory) => subcategory.slug === subcategorySlug);
      const matchesSubcategory = subcategorySlug === 'all' || product.subcategory_id === selectedSubcategory?.id;
      const matchesSearch = !query || `${product.name} ${product.description} ${product.categoryName} ${product.subcategoryName}`.toLowerCase().includes(query);
      return matchesCategory && matchesSubcategory && matchesSearch;
    });
  }, [catalog, categorySlug, search, selectedCategory, subcategorySlug]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: CatalogProduct) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) return current.map((item) => item.product.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, 20) } : item);
      return [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const changeQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      setCart((current) => current.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((current) => current.map((item) => item.product.id === productId ? { ...item, quantity: Math.min(quantity, 20) } : item));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-ink font-body text-mist">
      <Navbar />
      <main className="pt-[72px]">
        <section className="relative overflow-hidden pb-14 pt-20 lg:pb-20 lg:pt-28">
          <div className="absolute left-[10%] top-0 h-80 w-80 rounded-full bg-gold-500/10 blur-[130px]" />
          <div className="absolute right-[8%] top-1/3 h-96 w-96 rounded-full bg-gold-600/8 blur-[150px]" />
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-500"><Sparkles className="h-4 w-4" />3B Collection</span>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] text-mist sm:text-5xl lg:text-6xl">Choose the right care for <span className="gold-text">your car.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">Browse the original 3B Car Wash service collection, choose the care your vehicle needs, and send your complete booking request straight to WhatsApp.</p>
            </Reveal>

            <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3 text-sm text-muted"><SlidersHorizontal className="h-4 w-4 text-gold-500" /><span>{visibleProducts.length} services available</span></div>
              <button type="button" onClick={() => setCartOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-5 py-3 text-sm font-semibold text-ink shadow-[0_8px_26px_rgba(201,164,92,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(201,164,92,0.45)]"><ShoppingBag className="h-4 w-4" /> Cart {cartCount > 0 && <span className="rounded-full bg-ink/20 px-2 py-0.5 text-xs">{cartCount}</span>}</button>
            </div>
          </div>
        </section>

        <section className="relative bg-panel/60 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between lg:p-5">
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => { setCategorySlug('all'); setSubcategorySlug('all'); }} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${categorySlug === 'all' ? 'bg-gold-500 text-ink' : 'border border-white/10 bg-white/5 text-muted hover:border-gold-500/40 hover:text-mist'}`}>All Products</button>
                {catalog?.categories.map((category) => <button key={category.id} type="button" onClick={() => { setCategorySlug(category.slug); setSubcategorySlug('all'); }} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${categorySlug === category.slug ? 'bg-gold-500 text-ink' : 'border border-white/10 bg-white/5 text-muted hover:border-gold-500/40 hover:text-mist'}`}>{category.name}</button>)}
              </div>
              <label className="relative block lg:w-72">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search services" className="w-full rounded-full border border-white/10 bg-ink/70 py-2.5 pl-11 pr-4 text-sm text-mist outline-none placeholder:text-muted/70 focus:border-gold-500/60" />
              </label>
            </div>

            {selectedCategory && availableSubcategories.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" onClick={() => setSubcategorySlug('all')} className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${subcategorySlug === 'all' ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-white/10 text-muted hover:border-gold-500/30 hover:text-mist'}`}>All {selectedCategory.name}</button>
                {availableSubcategories.map((subcategory) => <button key={subcategory.id} type="button" onClick={() => setSubcategorySlug(subcategory.slug)} className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${subcategorySlug === subcategory.slug ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-white/10 text-muted hover:border-gold-500/30 hover:text-mist'}`}>{subcategory.name}</button>)}
              </div>
            )}

            {loading && <div className="grid gap-6 pt-10 sm:grid-cols-2 lg:grid-cols-3"><div className="h-[27rem] animate-pulse rounded-[1.75rem] bg-white/5" /><div className="h-[27rem] animate-pulse rounded-[1.75rem] bg-white/5" /><div className="h-[27rem] animate-pulse rounded-[1.75rem] bg-white/5" /></div>}
            {error && <div className="mt-10 rounded-3xl border border-red-300/20 bg-red-300/10 p-8 text-center"><p className="text-sm text-red-100">{error}</p><button type="button" onClick={loadCatalog} className="mt-4 rounded-full border border-red-200/30 px-5 py-2 text-sm font-semibold text-red-100 hover:bg-red-200/10">Try again</button></div>}
            {!loading && !error && visibleProducts.length === 0 && <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-12 text-center"><h2 className="font-display text-2xl font-semibold text-mist">No matching services</h2><p className="mt-2 text-sm text-muted">Try another category or clear your search.</p></div>}
            {!loading && !error && visibleProducts.length > 0 && <div className="grid gap-6 pt-10 sm:grid-cols-2 lg:grid-cols-3">{visibleProducts.map((product, index) => <Reveal key={product.id} delay={0.06 * index}><ProductCard product={product} onAdd={addToCart} /></Reveal>)}</div>}
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onChangeQuantity={changeQuantity} onRemove={(productId) => changeQuantity(productId, 0)} onSubmitted={() => { setCart([]); setCartOpen(false); }} />
    </div>
  );
}
