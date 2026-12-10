import { services } from '@/config/site';
import { Reveal, SectionHeading } from '@/components/Reveal';
import ServiceCard from '@/components/ServiceCard';

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-panel/60 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px gold-line" />
      <div className="absolute right-[-10%] top-[10%] h-96 w-96 rounded-full bg-gold-500/6 blur-[140px]" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Premium"
          highlight="Services"
          description="From thorough exterior washing to meticulous interior cleaning, we bring a fresh, polished look to every surface."
        />
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={0.08 * i}>
              <ServiceCard service={service} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
