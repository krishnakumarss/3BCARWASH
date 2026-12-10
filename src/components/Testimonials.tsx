import { Quote, Star } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/Reveal';

const testimonials = [
  {
    quote: 'I regularly use 3B Doorstep for my car wash, and I am extremely satisfied. Surya always arrives right on time and is incredibly professional. The exterior wash leaves my car looking brand new, and the attention to detail with the wheel and tyre cleaning is impressive.',
    name: '3B Doorstep Customer',
    detail: 'Home service booking',
  },
  {
    quote: 'I am really impressed with the car wash service. The staff is friendly, and they pay attention to every detail. My car always comes out looking brand new. Great job!',
    name: 'Happy Customer',
    detail: 'Premium car wash',
  },
  {
    quote: 'Excellent service. Booking was simple, and the team did an amazing job cleaning my car. It is so convenient, and the results are always top-notch. Highly recommended!',
    name: 'Returning Customer',
    detail: 'Detailing service',
  },
  {
    quote: 'Fast, reliable, and thorough. The car wash exceeded my expectations. My car is spotless, and the pricing is reasonable. I will definitely use this service again.',
    name: 'Happy Customer',
    detail: 'Regular service',
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute right-[-8%] top-1/4 h-96 w-96 rounded-full bg-gold-500/6 blur-[140px]" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Customer Stories"
          title="The Shine People"
          highlight="Come Back For"
          description="Clean on the outside, fresh on the inside — hear from the customers who trust 3B with their vehicles."
        />
        <div className="grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Reveal key={`${testimonial.name}-${index}`} delay={0.08 * index} className="h-full">
              <article className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/35 hover:bg-white/[0.08]">
                <Quote className="h-8 w-8 text-gold-500/60 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.5} />
                <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">“{testimonial.quote}”</p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex gap-1 text-gold-400">
                    {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="h-3.5 w-3.5 fill-current" />)}
                  </div>
                  <p className="mt-3 font-display text-sm font-semibold text-mist">{testimonial.name}</p>
                  <p className="mt-1 text-xs text-muted">{testimonial.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
