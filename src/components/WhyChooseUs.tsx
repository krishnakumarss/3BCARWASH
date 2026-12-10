import { Droplet, Gem, Wallet, Smile } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/Reveal';

const features = [
  {
    icon: Droplet,
    title: 'Professional Cleaning',
    text: 'Certified detailers using proven techniques on every panel, seam and stitch.',
  },
  {
    icon: Gem,
    title: 'Quality Products',
    text: 'pH-neutral soaps, ceramic-grade sealants and premium conditioners only.',
  },
  {
    icon: Wallet,
    title: 'Affordable Pricing',
    text: 'Transparent packages with honest pricing — no hidden extras, ever.',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    text: 'We are not finished until the shine puts a smile on your face.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative overflow-hidden py-24 lg:py-32">
      <div className="animate-drift absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold-500/8 blur-[130px]" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Difference"
          title="Why Choose"
          highlight="3B Car Wash"
          description="Four promises we make on every single vehicle that rolls through our doors."
        />
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={0.08 * i} className="h-full">
              <div className="group relative flex h-full flex-col items-center gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-8 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5),0_0_32px_rgba(201,164,92,0.12)]">
                <span className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-500/40 bg-gold-500/10 text-gold-400 shadow-[0_0_28px_rgba(201,164,92,0.2)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <feature.icon className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-lg font-semibold text-mist">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
