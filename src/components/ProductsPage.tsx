import { useEffect, useMemo, useState } from 'react';
import { Search, ShoppingBag, SlidersHorizontal, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import { fetchCatalog, loadCartFromSession, saveCartToSession } from '@/lib/catalog';
import type { CatalogData, CatalogProduct, CartItem } from '@/lib/catalog';
import { Reveal } from '@/components/Reveal';

export default function ProductsPage() {
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [loading, setLoading] = useState(true);
  const [categorySlug, setCategorySlug] = useState('all');
  const [subcategorySlug, setSubcategorySlug] = useState('all');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => loadCartFromSession());
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetchCatalog().then(setCatalog).finally(() => setLoading(false));
  }, []);

  // Persist cart to sessionStorage on every change
  useEffect(() => {
    saveCartToSession(cart);
  }, [cart]);

  const selectedCategory = catalog?.categories.find((c) => c.slug === categorySlug);
  const availableSubcategories = useMemo(
    () => catalog?.subcategories.filter((s) => !selectedCategory || s.category_id === selectedCategory.id) ?? [],
    [catalog, selectedCategory]
  );

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (catalog?.products ?? []).filter((p) => {
      const matchesCategory = categorySlug === 'all' || p.category_id === selectedCategory?.id;
      const selectedSub = catalog?.subcategories.find((s) => s.slug === subcategorySlug);
      const matchesSub = subcategorySlug === 'all' || p.subcategory_id === selectedSub?.id;
      const matchesSearch = !query || `${p.name} ${p.description} ${p.categoryName} ${p.subcategoryName}`.toLowerCase().includes(query);
      return matchesCategory && matchesSub && matchesSearch;
    });
  }, [catalog, categorySlug, search, selectedCategory, subcategorySlug]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: CatalogProduct) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, 20) } : item
        );
      }
      return [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const changeQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      setCart((current) => current.filter((item) => item.product.id !== productId));
    } else {
      setCart((current) =>
        current.map((item) =>
          item.product.id === productId ? { ...item, quantity: Math.min(quantity, 20) } : item
        )
      );
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-ink font-body text-mist">
      <Navbar />
      <main className="pt-[72px]">
        {/* Hero */}
        <section className="relative overflow-hidden pb-10 pt-16 lg:pb-14 lg:pt-24">
          <div className="absolute left-[10%] top-0 h-72 w-72 rounded-full bg-gold-500/8 blur-[120px]" />
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-500">
                <Sparkles className="h-3.5 w-3.5" />3B Collection
              </span>
              <h1 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-mist sm:text-4xl lg:text-5xl">
                Choose the right care for <span className="gold-text">your car.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Browse our full range of car care products. Add to cart, fill your details, and send your order directly on WhatsApp.
              </p>
            </Reveal>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <SlidersHorizontal className="h-3.5 w-3.5 text-gold-500" />
                <span>{loading ? '…' : visibleProducts.length} products</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-4 py-2.5 text-xs font-semibold text-ink shadow-[0_6px_20px_rgba(201,164,92,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(201,164,92,0.45)]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Cart
                {cartCount > 0 && (
                  <span className="rounded-full bg-ink/25 px-1.5 py-0.5 text-[10px] font-bold">{cartCount}</span>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Filter bar */}
        <section className="sticky top-[72px] z-30 border-b border-white/8 bg-ink/95 backdrop-blur-xl">
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Categories */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => { setCategorySlug('all'); setSubcategorySlug('all'); }}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${categorySlug === 'all' ? 'bg-gold-500 text-ink' : 'border border-white/10 bg-white/5 text-muted hover:border-gold-500/40 hover:text-mist'}`}
                >
                  All
                </button>
                {catalog?.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => { setCategorySlug(cat.slug); setSubcategorySlug('all'); }}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${categorySlug === cat.slug ? 'bg-gold-500 text-ink' : 'border border-white/10 bg-white/5 text-muted hover:border-gold-500/40 hover:text-mist'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              {/* Search */}
              <label className="relative block sm:w-56">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products…"
                  className="w-full rounded-full border border-white/10 bg-ink/70 py-2 pl-9 pr-4 text-xs text-mist outline-none placeholder:text-muted/60 focus:border-gold-500/60"
                />
              </label>
            </div>
            {/* Subcategories */}
            {selectedCategory && availableSubcategories.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pb-3">
                <button
                  type="button"
                  onClick={() => setSubcategorySlug('all')}
                  className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${subcategorySlug === 'all' ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-white/10 text-muted hover:text-mist'}`}
                >
                  All {selectedCategory.name}
                </button>
                {availableSubcategories.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSubcategorySlug(sub.slug)}
                    className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${subcategorySlug === sub.slug ? 'border-gold-500/50 bg-gold-500/10 text-gold-300' : 'border-white/10 text-muted hover:text-mist'}`}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Product grid */}
        <section className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
          {loading && (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-xl bg-white/5" />
              ))}
            </div>
          )}
          {!loading && visibleProducts.length === 0 && (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <h2 className="font-display text-xl font-semibold text-mist">No products found</h2>
              <p className="mt-2 text-sm text-muted">Try another category or clear your search.</p>
            </div>
          )}
          {!loading && visibleProducts.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {visibleProducts.map((product, index) => (
                <Reveal key={product.id} delay={0.03 * Math.min(index, 15)}>
                  <ProductCard product={product} onAdd={addToCart} />
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onRemove={(id) => changeQuantity(id, 0)}
        onSubmitted={() => { setCart([]); setCartOpen(false); }}
      />
    </div>
  );
}
