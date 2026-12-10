import { Sparkle, Instagram, Facebook, Youtube, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import { navLinks, services, site } from '@/config/site';

const socials = [
  { icon: Instagram, href: site.social.instagram, label: 'Instagram' },
  { icon: Facebook, href: site.social.facebook, label: 'Facebook' },
  { icon: Youtube, href: site.social.youtube, label: 'YouTube' }
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-panel/80">
      <div className="absolute inset-x-0 top-0 h-px gold-line" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <a href="/#home" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/50 bg-gold-500/10 text-gold-500">
              <Sparkle className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <span className="font-display text-lg font-bold tracking-[0.18em] text-mist">
              3B <span className="text-gold-500">CAR WASH</span>
            </span>
          </a>
          <p className="text-sm leading-relaxed text-muted">{site.description}</p>
          <div className="flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-muted transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:text-gold-400"
              >
                <social.icon className="h-5 w-5" strokeWidth={1.7} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-gold-500">Quick Links</h3>
          <ul className="mt-6 flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted transition-colors duration-300 hover:text-gold-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-gold-500">Services</h3>
          <ul className="mt-6 flex flex-col gap-3">
            {services.map((service) => (
              <li key={service.title}>
                <a href="/#services" className="text-sm text-muted transition-colors duration-300 hover:text-gold-400">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-gold-500">Contact</h3>
          <ul className="mt-6 flex flex-col gap-4 text-sm text-muted">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              <a href={site.phoneHref} className="transition-colors hover:text-gold-400">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold-400">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              <span>{site.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <p className="text-center text-xs text-muted">
          © {new Date().getFullYear()} {site.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
