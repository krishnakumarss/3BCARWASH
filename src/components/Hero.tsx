import { ChevronDown, ShieldCheck, Star, Clock } from 'lucide-react';
import { heroImage } from '@/config/site';
import { Reveal } from '@/components/Reveal';

const floatingCards = [
  { icon: Star, title: '5-Star Rated', text: 'Trusted by car owners', className: 'right-[4%] top-[20%] xl:right-[7%]', delay: '0.9s' },
  { icon: ShieldCheck, title: 'Paint Safe', text: 'pH-neutral products', className: 'right-[4%] top-[37%] xl:right-[7%]', delay: '1.1s' },
  { icon: Clock, title: 'Open Daily', text: 'Walk-ins welcome', className: 'right-[4%] bottom-[13%] xl:right-[7%]', delay: '1.3s' },
];

const staggerClasses = [
  'hero-enter-d1',
  'hero-enter-d2',
  'hero-enter-d3',
  'hero-enter-d4',
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="hero-zoom absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury black car in a premium detailing studio"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      <div className="animate-drift absolute left-[12%] top-[18%] h-72 w-72 rounded-full bg-gold-500/15 blur-[110px]" />
      <div className="animate-drift absolute right-[8%] top-[55%] h-80 w-80 rounded-full bg-gold-600/10 blur-[130px] [animation-delay:5s]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8 lg:pb-32">
        <div className="max-w-3xl">
          <div className={`glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 ${staggerClasses[0]}`}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
              Premium Auto Detailing
            </span>
          </div>

          <h1
            className={`mt-6 font-display text-4xl font-bold leading-[1.12] text-mist sm:text-5xl lg:text-[4.2rem] ${staggerClasses[1]}`}
          >
            YOUR CAR DESERVES
            <br />
            <span className="gold-text">A BETTER SHINE.</span>
          </h1>

          <p className={`mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg ${staggerClasses[2]}`}>
            A little maintenance now keeps your ride looking fresh and feeling young. Our service is your satisfaction; excellence is our promise.
          </p>

          <div className={`mt-9 flex flex-col gap-4 sm:flex-row sm:items-center ${staggerClasses[3]}`}>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-8 py-4 text-sm font-semibold text-ink shadow-[0_10px_36px_rgba(201,164,92,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(201,164,92,0.55)]"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold text-mist transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/40 hover:text-gold-300"
            >
              Contact Us
            </a>
          </div>
        </div>

        {floatingCards.map((card) => (
          <div
            key={card.title}
            style={{ animationDelay: card.delay }}
            className={`pointer-events-none animate-float-soft glass glass-glow hero-enter-d5 absolute z-10 hidden items-center gap-3.5 rounded-2xl px-5 py-4 md:flex ${card.className}`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-500/40 bg-gold-500/10 text-gold-400">
              <card.icon className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <span>
              <span className="block font-display text-sm font-semibold text-mist">{card.title}</span>
              <span className="block text-xs text-muted">{card.text}</span>
            </span>
          </div>
        ))}

        <div className={`mt-16 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-5 lg:max-w-2xl ${staggerClasses[3]}`}>
          {[
            { value: '4K+', label: 'Cars Detailed' },
            { value: '4.9★', label: 'Average Rating' },
            { value: '6+', label: 'Years Experience' },
          ].map((stat) => (
            <div key={stat.label} className="px-4 text-center sm:px-6">
              <p className="font-display text-2xl font-bold text-gold-400 sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted sm:text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <Reveal delay={1.6}>
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="flex flex-col items-center gap-2 text-muted transition-colors hover:text-gold-400"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em]">Scroll</span>
            <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
              <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-gold-500" />
            </span>
            <ChevronDown className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
