import { useEffect, useState } from 'react';
import { Menu, X, Sparkle } from 'lucide-react';
import { navLinks } from '@/config/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-ink/70 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="/#home" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/50 bg-gold-500/10 text-gold-500 shadow-[0_0_20px_rgba(201,164,92,0.25)] transition-transform duration-300 group-hover:rotate-12">
            <Sparkle className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.18em] text-mist">
            3B <span className="text-gold-500">CAR WASH</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-medium tracking-wide text-muted transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold-500 after:transition-all after:duration-300 hover:text-mist hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/#contact"
          className="hidden rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-6 py-2.5 text-sm font-semibold text-ink shadow-[0_8px_28px_rgba(201,164,92,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(201,164,92,0.5)] lg:inline-flex"
        >
          Get a Quote
        </a>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-mist backdrop-blur-md transition-colors hover:border-gold-500/40 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-b border-white/10 bg-ink/90 backdrop-blur-2xl transition-all duration-400 ease-out lg:hidden ${
          open ? 'max-h-[440px] opacity-100' : 'max-h-0 border-b-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 pb-6 pt-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-muted transition-colors hover:bg-white/5 hover:text-gold-400"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-3">
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-6 py-3 text-center text-sm font-semibold text-ink shadow-[0_8px_28px_rgba(201,164,92,0.35)]"
            >
              Get a Quote
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
