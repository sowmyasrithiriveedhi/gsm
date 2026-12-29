import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { buildWhatsAppUrl, STORE_INFO } from '../data/catalog';
import type { AppRoute } from '../components/Layout';
import { Reveal } from '../components/Reveal';

interface ContactUsPageProps {
  onNavigate: (route: AppRoute) => void;
}

interface SavedEnquiry {
  ref: string;
  name: string;
  phone: string;
  interest: string;
  message: string;
}

export function ContactUsPage({ onNavigate }: ContactUsPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Buying a Home Sewing Machine');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    setError('');
    const record: SavedEnquiry = {
      ref: `ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      interest,
      message: message.trim() || 'Requesting details and pricing.',
    };
    try {
      const existing = JSON.parse(localStorage.getItem('gsm_enquiries') || '[]');
      localStorage.setItem('gsm_enquiries', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(record);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="bg-surface">
      {/* Header */}
      <section className="border-b border-outline bg-surface-secondary py-10 lg:py-12">
        <Reveal immediate direction="up" distance={14} className="mx-auto max-w-7xl px-4 lg:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-2 text-label-sm font-bold text-on-surface-muted"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-primary hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Contact Us</span>
          </nav>
          <h1 className="font-headline text-display-lg-mobile font-bold text-primary md:text-display-lg">
            Contact Gopal Sewing Machines
          </h1>
          <p className="mt-2 max-w-prose font-body text-body-lg text-on-surface-muted">
            Visit our showroom on Truck Road, Gandhi Bomma, Nellore, call us directly, or send an
            enquiry on WhatsApp for latest pricing, spare parts, or servicing.
          </p>
        </Reveal>
      </section>

      {/* Main Contact Grid */}
      <section className="border-b border-outline py-12 lg:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-12 lg:px-6">
          {/* Contact Details */}
          <Reveal direction="left" distance={18} className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-5 rounded-md border border-outline bg-surface-secondary p-6">
              <h2 className="font-body text-headline-md font-bold text-primary">
                Store Information
              </h2>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-body text-label-sm font-bold text-on-surface-muted">Address</p>
                  <p className="font-body text-body-md text-on-surface">{STORE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-body text-label-sm font-bold text-on-surface-muted">
                    Phone (Placeholder)
                  </p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="font-mono text-mono-md font-medium tabular-nums text-primary hover:underline"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-body text-label-sm font-bold text-on-surface-muted">
                    WhatsApp (Placeholder)
                  </p>
                  <p className="font-mono text-mono-md font-medium tabular-nums text-primary">
                    {STORE_INFO.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-body text-label-sm font-bold text-on-surface-muted">
                    Store Hours
                  </p>
                  <p className="font-body text-body-md text-on-surface">{STORE_INFO.hours}</p>
                  <p className="font-body text-label-sm text-on-surface-muted">
                    {STORE_INFO.hoursSunday}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 font-body text-label-lg font-bold text-on-accent hover:bg-primary hover:text-on-primary"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Gopal Sewing Machines, I would like to enquire about your machines and store timings.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 font-body text-label-lg font-bold text-on-whatsapp hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Enquiry Form */}
          <Reveal direction="right" distance={18} delay={0.08} className="lg:col-span-7">
            <div className="rounded-md border border-outline bg-surface p-6 sm:p-8">
              <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-md">
                Send Us an Enquiry
              </h2>
              <p className="mt-1 font-body text-body-md text-on-surface-muted">
                Tell us what you are looking for — we are happy to help you compare models or
                confirm spare parts stock.
              </p>

              {submitted && (
                <div className="mt-5 rounded-md border border-success/40 bg-success/10 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-2">
                      <p className="font-body text-title-md font-bold text-primary">
                        Enquiry Recorded — Ref <span className="font-mono">{submitted.ref}</span>
                      </p>
                      <p className="font-body text-body-md text-on-surface">
                        Thank you, {submitted.name}. You can also forward this enquiry directly
                        to our WhatsApp number for an immediate reply.
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Gopal Sewing Machines, Enquiry ${submitted.ref}:\nName: ${submitted.name}\nPhone: ${submitted.phone}\nTopic: ${submitted.interest}\nMessage: ${submitted.message}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-md bg-whatsapp px-4 py-2 font-body text-label-sm font-bold text-on-whatsapp hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                {error && (
                  <p className="rounded-md border border-error/40 bg-error/10 px-4 py-2.5 font-body text-body-md text-error">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-body text-label-sm font-bold text-primary"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="font-body text-label-sm font-bold text-primary"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-interest"
                    className="font-body text-label-sm font-bold text-primary"
                  >
                    What can we help you with?
                  </label>
                  <select
                    id="contact-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option>Buying a Home Sewing Machine</option>
                    <option>Buying an Industrial / Boutique Machine</option>
                    <option>Embroidery or Overlock Machine</option>
                    <option>Spare Parts, Motors or Accessories</option>
                    <option>Machine Repair or Servicing</option>
                    <option>General Store Enquiry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="font-body text-label-sm font-bold text-primary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share the brand, model, or question you have in mind..."
                    className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-6 py-3 font-body text-label-lg font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary cursor-pointer"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full Width Map */}
      <section className="bg-surface-secondary py-12">
        <Reveal className="mx-auto max-w-7xl px-4 lg:px-6">
          <h2 className="mb-6 font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-md">
            Find Us in Nellore
          </h2>
          <div className="overflow-hidden rounded-md border border-outline bg-surface">
            <iframe
              src={STORE_INFO.mapsEmbedUrl}
              title="Gopal Sewing Machines Location Map"
              className="h-96 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
