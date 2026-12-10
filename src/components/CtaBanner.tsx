import { Sparkle } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="animate-drift absolute left-1/2 top-1/2 h-72 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="glass glass-glow relative overflow-hidden rounded-[2.5rem] px-8 py-14 text-center sm:px-14">
            <div className="absolute inset-x-16 top-0 h-px gold-line" />
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-500/50 bg-gold-500/10 text-gold-400 shadow-[0_0_32px_rgba(201,164,92,0.3)]">
              <Sparkle className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <h2 className="mx-auto mt-6 max-w-xl font-display text-3xl font-semibold leading-tight text-mist sm:text-4xl">
              Ready for a <span className="gold-text">showroom shine?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Book your slot today — most services are done the same day, and every finish leaves our
              studio turnkey perfect.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-9 py-4 text-sm font-semibold text-ink shadow-[0_10px_36px_rgba(201,164,92,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(201,164,92,0.55)]"
              >
                Book a Wash Now
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-9 py-4 text-sm font-semibold text-mist backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/40 hover:text-gold-300"
              >
                View Packages
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
