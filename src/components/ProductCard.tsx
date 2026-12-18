import { Plus, Sparkles, Weight } from 'lucide-react';
import type { CatalogProduct } from '@/lib/catalog';
import { formatPrice } from '@/lib/catalog';

type ProductCardProps = {
  product: CatalogProduct;
  onAdd: (product: CatalogProduct) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const weightLabel =
    product.weight_kg < 1
      ? `${Math.round(product.weight_kg * 1000)} g`
      : `${product.weight_kg} kg`;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-white/8 bg-[#111318] transition-all duration-300 hover:border-gold-500/40 hover:shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_20px_rgba(201,164,92,0.08)]">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-black/30">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/80 via-transparent to-transparent" />
        {product.is_featured && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full border border-gold-400/40 bg-ink/80 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-sm">
            <Sparkles className="h-2.5 w-2.5" /> Top Pick
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-500/80">
            {product.subcategoryName}
          </p>
          <h2 className="mt-1 text-sm font-semibold leading-snug text-mist group-hover:text-gold-200 transition-colors duration-200 line-clamp-2">
            {product.name}
          </h2>
          <p className="mt-1 text-[11px] leading-relaxed text-muted line-clamp-2">{product.description}</p>
        </div>

        {/* Weight badge */}
        <div className="flex items-center gap-1 text-[10px] text-muted/70">
          <Weight className="h-3 w-3 shrink-0" />
          <span>{weightLabel} · ₹{Math.max(50, Math.ceil(product.weight_kg * 50))} delivery</span>
        </div>

        {/* Price + Add */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5">
          <div>
            <p className="font-display text-base font-bold text-gold-400 leading-none">{formatPrice(product.price)}</p>
            <p className="mt-0.5 text-[10px] text-muted">{product.unit_label}</p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(product)}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-ink shadow-[0_4px_14px_rgba(201,164,92,0.35)] transition-all duration-200 hover:bg-gold-400 hover:shadow-[0_6px_18px_rgba(201,164,92,0.5)] active:scale-95 shrink-0"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </article>
  );
}
