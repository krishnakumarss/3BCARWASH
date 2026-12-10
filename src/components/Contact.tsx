import { useState } from 'react';
import type { FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, Send, AlertCircle } from 'lucide-react';
import { services, site } from '@/config/site';
import { Reveal, SectionHeading } from '@/components/Reveal';

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const emptyForm: FormState = { name: '', phone: '', email: '', service: '', message: '' };

function validate(form: FormState) {
  const errors: Partial<FormState> = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!form.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (!form.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!form.service) errors.service = 'Please select a service.';
  if (!form.message.trim()) errors.message = 'Please tell us a little about your car.';
  return errors;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
      <AlertCircle className="h-3.5 w-3.5" /> {message}
    </p>
  );
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-ink/50 px-4 py-3 text-sm text-mist placeholder:text-muted/60 outline-none backdrop-blur-md transition-colors duration-300 focus:border-gold-500/70 ${
    hasError ? 'border-red-400/60' : 'border-white/10 hover:border-white/20'
  }`;

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const set = (key: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).some((k) => next[k as keyof FormState])) return;

    const text = [
      `Hello ${site.brand}! I would like to book a service.`,
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Service: ${form.service}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const contactItems = [
    { icon: Phone, label: 'Call Us', value: site.phone, href: site.phoneHref },
    { icon: Mail, label: 'Email Us', value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: 'Visit Us', value: site.location },
    { icon: Clock, label: 'Working Hours', value: site.hours.map((h) => `${h.days}: ${h.time}`).join(' · ') },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      <div className="animate-drift absolute bottom-0 left-[10%] h-80 w-80 rounded-full bg-gold-500/8 blur-[130px]" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Give Your Car"
          highlight="The Shine It Deserves."
          description="Send us an enquiry and we will confirm your slot right away — the form opens WhatsApp with your details pre-filled."
        />

        <div className="grid w-full gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              {contactItems.map((item) => {
                const Wrapper = item.href ? 'a' : 'div';
                return (
                  <Wrapper
                    key={item.label}
                    {...(item.href ? { href: item.href } : {})}
                    className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md transition-all duration-300 hover:border-gold-500/35 hover:bg-white/[0.08]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-500/40 bg-gold-500/10 text-gold-400 transition-transform duration-300 group-hover:scale-110">
                      <item.icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-mist">{item.value}</span>
                    </span>
                  </Wrapper>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              noValidate
              className="glass glass-glow flex flex-col gap-5 rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Customer Name
                  </label>
                  <input id="name" type="text" placeholder="John Carter" value={form.name} onChange={set('name')} className={inputClass(!!errors.name)} />
                  <FieldError message={errors.name} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Phone Number
                  </label>
                  <input id="phone" type="tel" placeholder="7871948013" value={form.phone} onChange={set('phone')} className={inputClass(!!errors.phone)} />
                  <FieldError message={errors.phone} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Email Address
                  </label>
                  <input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className={inputClass(!!errors.email)} />
                  <FieldError message={errors.email} />
                </div>
                <div>
                  <label htmlFor="service" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Select Service
                  </label>
                  <select id="service" value={form.service} onChange={set('service')} className={`${inputClass(!!errors.service)} appearance-none ${form.service ? '' : 'text-muted/60'}`}>
                    <option value="" disabled className="bg-panel text-muted">
                      Choose a service…
                    </option>
                    {services.map((s) => (
                      <option key={s.title} value={s.title} className="bg-panel text-mist">
                        {s.title}
                      </option>
                    ))}
                    <option value="Other" className="bg-panel text-mist">
                      Other / Not Sure
                    </option>
                  </select>
                  <FieldError message={errors.service} />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  Message
                </label>
                <textarea id="message" rows={4} placeholder="Tell us about your car and what it needs…" value={form.message} onChange={set('message')} className={`${inputClass(!!errors.message)} resize-none`} />
                <FieldError message={errors.message} />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-8 py-4 text-sm font-semibold text-ink shadow-[0_10px_36px_rgba(201,164,92,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(201,164,92,0.5)]"
              >
                Submit Enquiry
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>
              <p className="text-center text-xs text-muted">
                Submitting opens WhatsApp with your enquiry pre-filled — no message is sent until you confirm it there.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
