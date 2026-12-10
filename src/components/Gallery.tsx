import { galleryImages } from '@/config/site';
import { Reveal, SectionHeading } from '@/components/Reveal';

export default function Gallery() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-panel/60 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px gold-line" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title="The Proof Is In"
          highlight="The Shine"
          description="A glimpse of the finishes we deliver every day — from foam baths to mirror-gloss polishing."
        />
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image, i) => (
            <Reveal
              key={image.src}
              delay={0.05 * i}
              className={image.span === 'tall' ? 'sm:row-span-2' : undefined}
            >
              <figure className="group relative h-64 overflow-hidden rounded-2xl border border-white/10 sm:h-full sm:min-h-[16rem]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                <figcaption className="absolute bottom-4 left-5 flex translate-y-2 items-center gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="h-px w-6 bg-gold-500" />
                  <span className="font-display text-sm font-semibold tracking-wide text-mist">
                    {image.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
