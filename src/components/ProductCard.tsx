import { Plus, Sparkles } from 'lucide-react';
import type { CatalogProduct } from '@/lib/catalog';
import { formatPrice } from '@/lib/catalog';

type ProductCardProps = {
  product: CatalogProduct;
  onAdd: (product: CatalogProduct) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.05] shadow-[0_18px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/40 hover:shadow-[0_28px_70px_rgba(0,0,0,0.45),0_0_36px_rgba(201,164,92,0.12)]">
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        {product.is_featured && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-ink/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-300 backdrop-blur-md">
            <Sparkles className="h-3 w-3" /> Recommended
          </span>
        )}
        <span className="absolute bottom-4 left-5 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-mist backdrop-blur-md">
          {product.subcategoryName}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-500">{product.categoryName}</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-mist transition-colors duration-300 group-hover:text-gold-300">
            {product.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/10 pt-4">
          <div>
            <p className="font-display text-2xl font-bold text-gold-400">{formatPrice(product.price)}</p>
            <p className="mt-1 text-xs text-muted">{product.unit_label}</p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-4 py-2.5 text-xs font-semibold text-ink shadow-[0_8px_24px_rgba(201,164,92,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(201,164,92,0.45)]"
          >
            <Plus className="h-4 w-4" /> Add to cart
          </button>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </article>
  );
}
