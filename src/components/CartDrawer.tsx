import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, Minus, Plus, Scale, Send, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { calcDelivery, DELIVERY_RATE_PER_KG, MIN_DELIVERY_FEE, formatPrice, clearCartSession } from '@/lib/catalog';
import type { CartItem } from '@/lib/catalog';
import { site } from '@/config/site';

type CartDrawerProps = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onChangeQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  onSubmitted: () => void;
};

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
};

const emptyForm: FormState = { name: '', phone: '', email: '', address: '', notes: '' };

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim())) errors.phone = 'Please enter a valid phone number.';
  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.address.trim().length < 5) errors.address = 'Please enter your full delivery address.';
  return errors;
}

const formatWeight = (kg: number) => (kg < 1 ? `${Math.round(kg * 1000)} g` : `${kg.toFixed(2).replace(/\.00$/, '')} kg`);

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-ink/70 px-4 py-3 text-sm text-mist placeholder:text-muted/60 outline-none transition-colors focus:border-gold-500/70 ${
    hasError ? 'border-red-400/70' : 'border-white/10 hover:border-white/20'
  }`;

export default function CartDrawer({
  open,
  items,
  onClose,
  onChangeQuantity,
  onRemove,
  onSubmitted,
}: CartDrawerProps) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const delivery = calcDelivery(items);
  const grandTotal = subtotal + delivery;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const set = (key: keyof FormState) => (event: { target: { value: string } }) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
    if (submitError) setSubmitError('');
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || items.length === 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const itemLines = items
        .map(
          (item) =>
            `- ${item.product.name} x${item.quantity} (${formatPrice(item.product.price * item.quantity)}) — ${formatWeight(item.product.weight_kg * item.quantity)}`
        )
        .join('\n');
      const message = [
        `Hello ${site.brand}! I would like to order these products:`,
        '',
        itemLines,
        '',
        `Subtotal: ${formatPrice(subtotal)}`,
        `Total weight: ${formatWeight(items.reduce((sum, item) => sum + item.product.weight_kg * item.quantity, 0))}`,
        `Delivery (${DELIVERY_RATE_PER_KG}/kg, min ${formatPrice(MIN_DELIVERY_FEE)}): ${formatPrice(delivery)}`,
        `Grand total: ${formatPrice(grandTotal)}`,
        '',
        `Name: ${form.name.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `Email: ${form.email.trim()}`,
        `Address: ${form.address.trim()}`,
        form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
      clearCartSession();
      onSubmitted();
      const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!popup) window.location.href = whatsappUrl;
    } catch {
      setSubmitError('We could not open WhatsApp. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <button type="button" aria-label="Close cart" onClick={onClose} className="absolute inset-0 bg-ink/75 backdrop-blur-sm" />
      <aside className="relative flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-panel shadow-[-20px_0_80px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">Your selection</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-mist">Order cart</h2>
          </div>
          <button type="button" aria-label="Close cart" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-muted transition-colors hover:border-gold-500/40 hover:text-mist">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {items.length === 0 ? (
            <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-500/30 bg-gold-500/10 text-gold-400">
                <ShoppingBag className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-mist">Your cart is empty</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">Add products from the collection and we will prepare your WhatsApp order.</p>
              <button type="button" onClick={onClose} className="mt-6 rounded-full border border-gold-500/40 px-5 py-2.5 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-500/10">Browse products</button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                    <img src={item.product.image_url} alt="" className="h-20 w-20 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-sm font-semibold text-mist">{item.product.name}</h3>
                          <p className="mt-1 text-xs text-muted">{formatPrice(item.product.price)} {item.product.unit_label} · {formatWeight(item.product.weight_kg)} each</p>
                        </div>
                        <button type="button" aria-label={`Remove ${item.product.name}`} onClick={() => onRemove(item.product.id)} className="text-muted transition-colors hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-ink/50 p-1">
                          <button type="button" aria-label="Decrease quantity" onClick={() => onChangeQuantity(item.product.id, item.quantity - 1)} className="flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-mist"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="w-5 text-center text-sm text-mist">{item.quantity}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => onChangeQuantity(item.product.id, item.quantity + 1)} className="flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-mist"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <span className="font-display text-sm font-semibold text-gold-300">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Subtotal</span>
                    <span className="text-mist">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted"><Scale className="h-4 w-4" />Total weight</span>
                    <span className="text-mist">{formatWeight(items.reduce((sum, item) => sum + item.product.weight_kg * item.quantity, 0))}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted"><Truck className="h-4 w-4" />Delivery ({DELIVERY_RATE_PER_KG}/kg, min {formatPrice(MIN_DELIVERY_FEE)})</span>
                    <span className="text-mist">{formatPrice(delivery)}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-sm text-muted">Grand total</span>
                    <span className="font-display text-2xl font-bold text-gold-400">{formatPrice(grandTotal)}</span>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">Delivery is charged at ₹{DELIVERY_RATE_PER_KG} per kg of product weight, with a minimum of {formatPrice(MIN_DELIVERY_FEE)} per order. We will confirm everything on WhatsApp.</p>
              </div>

              <form onSubmit={submit} noValidate className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-500">Order details</p>
                  <p className="mt-2 text-sm text-muted">Share your contact and delivery details and we will open WhatsApp with your selected products ready to send.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Name
                    <input aria-label="Name" value={form.name} onChange={set('name')} placeholder="Your name" className={`mt-2 ${inputClass(!!errors.name)}`} />
                    {errors.name && <span className="mt-1 block text-xs normal-case tracking-normal text-red-300">{errors.name}</span>}
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Phone
                    <input aria-label="Phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="Your phone number" className={`mt-2 ${inputClass(!!errors.phone)}`} />
                    {errors.phone && <span className="mt-1 block text-xs normal-case tracking-normal text-red-300">{errors.phone}</span>}
                  </label>
                </div>
                <label className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Email
                  <input aria-label="Email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={`mt-2 ${inputClass(!!errors.email)}`} />
                  {errors.email && <span className="mt-1 block text-xs normal-case tracking-normal text-red-300">{errors.email}</span>}
                </label>
                <label className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Address
                  <input aria-label="Address" value={form.address} onChange={set('address')} placeholder="Delivery address" className={`mt-2 ${inputClass(!!errors.address)}`} />
                  {errors.address && <span className="mt-1 block text-xs normal-case tracking-normal text-red-300">{errors.address}</span>}
                </label>
                <label className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Notes <span className="normal-case tracking-normal text-muted/60">(optional)</span>
                  <textarea aria-label="Notes" rows={3} value={form.notes} onChange={set('notes')} placeholder="Anything we should know?" className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-ink/70 px-4 py-3 text-sm text-mist placeholder:text-muted/60 outline-none transition-colors focus:border-gold-500/70" />
                </label>
                {submitError && <p className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"><AlertCircle className="h-4 w-4 shrink-0" />{submitError}</p>}
                <button type="submit" disabled={submitting} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-6 py-4 text-sm font-semibold text-ink shadow-[0_10px_30px_rgba(201,164,92,0.32)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgba(201,164,92,0.5)] disabled:cursor-wait disabled:opacity-60">
                  <Send className="h-4 w-4" />{submitting ? 'Opening WhatsApp…' : 'Continue to WhatsApp'}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
