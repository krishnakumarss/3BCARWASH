import { CarFront, Armchair, Droplets, Sparkles, Disc3, Crown } from 'lucide-react';
import type { Service } from '@/config/site';

const iconMap = {
  car: CarFront,
  armchair: Armchair,
  droplets: Droplets,
  sparkles: Sparkles,
  circleDot: Disc3,
  crown: Crown,
} as const;

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = iconMap[service.icon as keyof typeof iconMap] ?? CarFront;
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-[0_18px_50px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/40 hover:shadow-[0_28px_70px_rgba(0,0,0,0.55),0_0_36px_rgba(201,164,92,0.14)]">
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading={index < 3 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B10] via-[#080B10]/25 to-transparent" />
        <div className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-500/40 bg-ink/70 text-gold-500 shadow-[0_0_24px_rgba(201,164,92,0.25)] backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-5 w-5" strokeWidth={1.6} />
        </div>
      </div>
      <div className="flex flex-col gap-3 p-6 pt-4">
        <h3 className="font-display text-xl font-semibold text-mist transition-colors duration-300 group-hover:text-gold-400">
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">{service.description}</p>
        <span className="mt-1 h-px w-full bg-gradient-to-r from-gold-500/60 via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="pointer-events-none absolute inset-x-8 -bottom-px h-px bg-gradient-to-r from-transparent via-gold-500/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </article>
  );
}
