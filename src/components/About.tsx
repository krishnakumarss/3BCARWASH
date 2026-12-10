import { BadgeCheck, HandHeart, ThumbsUp } from 'lucide-react';
import { aboutImage, site } from '@/config/site';
import { Reveal, SectionHeading } from '@/components/Reveal';

const highlights = [
  { icon: BadgeCheck, title: 'Quality Service', text: 'Every finish inspected to showroom standard.' },
  { icon: HandHeart, title: 'Professional Care', text: 'Trained detailers treating your car like their own.' },
  { icon: ThumbsUp, title: 'Customer Satisfaction', text: 'Service that keeps clients coming back.' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-gold-500/5 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <img
              src={aboutImage}
              alt="Detailer washing a luxury car in a private residence"
              loading="lazy"
              className="aspect-[4/4.6] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>

          <div className="glass glass-glow animate-float-soft absolute -bottom-8 left-5 right-5 rounded-2xl p-6 sm:left-auto sm:right-[-1.5rem] sm:w-72">
            <p className="font-display text-4xl font-bold text-gold-500">6+</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Years of perfecting the art of automotive shine.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-10">
          <SectionHeading
            align="left"
            eyebrow="About Us"
            title="More Than Just"
            highlight="A Car Wash"
            description={site.description}
          />
          <div className="flex flex-col gap-5">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={0.1 * i}>
                <div className="group flex items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md transition-all duration-300 hover:border-gold-500/35 hover:bg-white/[0.08]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/40 bg-gold-500/10 text-gold-400 transition-transform duration-300 group-hover:scale-110">
                    <item.icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block font-display text-base font-semibold text-mist">{item.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
