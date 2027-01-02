import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Cog,
  Settings,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { buildWhatsAppUrl, SERVICES } from '../data/catalog';
import type { AppRoute } from '../components/Layout';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ServicesPageProps {
  onNavigate: (route: AppRoute) => void;
}

const SERVICE_ICONS = {
  build: Wrench,
  tune: SlidersHorizontal,
  precision: Cog,
  settings: Settings,
};

interface SavedServiceRequest {
  ref: string;
  name: string;
  phone: string;
  serviceType: string;
  brand: string;
  issue: string;
  createdAt: string;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(SERVICES[0].title);
  const [brand, setBrand] = useState('');
  const [issue, setIssue] = useState('');
  const [submitted, setSubmitted] = useState<SavedServiceRequest | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number so our team can reach you.');
      return;
    }
    setError('');
    const record: SavedServiceRequest = {
      ref: `GSM-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      serviceType,
      brand: brand.trim() || 'Not specified',
      issue: issue.trim() || 'General service enquiry',
      createdAt: new Date().toLocaleDateString('en-IN'),
    };
    try {
      const existing = JSON.parse(localStorage.getItem('gsm_service_requests') || '[]');
      localStorage.setItem('gsm_service_requests', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage restrictions
    }
    setSubmitted(record);
    setName('');
    setPhone('');
    setBrand('');
    setIssue('');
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
            <span className="text-primary">Services</span>
          </nav>
          <h1 className="font-headline text-display-lg-mobile font-bold text-primary md:text-display-lg">
            Complete Sewing Machine Solutions
          </h1>
          <p className="mt-2 max-w-prose font-body text-body-lg text-on-surface-muted">
            From routine oiling and needle timing to industrial direct-drive installation and
            genuine spare parts replacement — backed by our Nellore workshop since 1989.
          </p>
        </Reveal>
      </section>

      {/* Services Grid */}
      <section className="border-b border-outline py-12 lg:py-14">
        <StaggerGroup
          staggerDelay={0.07}
          className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:px-6"
        >
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            const waText = `Hello Gopal Sewing Machines, I would like to book ${service.title}. Please share availability and service details.`;
            return (
              <StaggerItem key={service.id} className="h-full">
                <article className="flex h-full flex-col justify-between gap-5 rounded-md border border-outline bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary hover:shadow-sm motion-reduce:hover:translate-y-0">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-md bg-accent-soft p-2.5 text-primary">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="font-body text-title-lg font-bold text-primary">
                          {service.title}
                        </h2>
                        <p className="font-body text-label-sm font-bold text-on-surface-muted">
                          {service.turnaround}
                        </p>
                      </div>
                    </div>
                    <p className="font-body text-body-md text-on-surface">{service.summary}</p>
                    <ul className="mt-1 flex flex-col gap-2">
                      {service.details.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2 font-body text-body-md text-on-surface-muted"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-success"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-outline pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setServiceType(service.title);
                        document
                          .getElementById('service-request-form')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-accent px-4 py-2 font-body text-label-sm font-bold text-on-accent hover:bg-primary hover:text-on-primary cursor-pointer"
                    >
                      Request This Service
                    </button>
                    <a
                      href={buildWhatsAppUrl(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-whatsapp px-4 py-2 font-body text-label-sm font-bold text-on-whatsapp hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* Service Request Form */}
      <section id="service-request-form" className="bg-surface-secondary py-12 lg:py-14">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <Reveal className="rounded-md border border-outline bg-surface p-6 sm:p-8">
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-md">
              Request Repair or Service
            </h2>
            <p className="mt-1 font-body text-body-md text-on-surface-muted">
              Leave your machine details below to prepare a service request, or forward it
              directly to our WhatsApp desk.
            </p>

            {submitted && (
              <div className="mt-5 rounded-md border border-success/40 bg-success/10 p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  <div className="flex flex-col gap-2">
                    <p className="font-body text-title-md font-bold text-primary">
                      Request Saved — Ref <span className="font-mono">{submitted.ref}</span>
                    </p>
                    <p className="font-body text-body-md text-on-surface">
                      Thank you, {submitted.name}. Your request for{' '}
                      <strong>{submitted.serviceType}</strong> is ready. Send it on WhatsApp for
                      the fastest response from our technician.
                    </p>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Gopal Sewing Machines, Service Request ${submitted.ref}:\nName: ${submitted.name}\nPhone: ${submitted.phone}\nService: ${submitted.serviceType}\nBrand/Model: ${submitted.brand}\nIssue: ${submitted.issue}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-md bg-whatsapp px-4 py-2 font-body text-label-sm font-bold text-on-whatsapp hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Send Request via WhatsApp</span>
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
                  <label htmlFor="svc-name" className="font-body text-label-sm font-bold text-primary">
                    Your Name *
                  </label>
                  <input
                    id="svc-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="svc-phone" className="font-body text-label-sm font-bold text-primary">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="svc-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="svc-type" className="font-body text-label-sm font-bold text-primary">
                    Service Needed
                  </label>
                  <select
                    id="svc-type"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="svc-brand" className="font-body text-label-sm font-bold text-primary">
                    Machine Brand / Model
                  </label>
                  <input
                    id="svc-brand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Usha Zig-Zag, Jack F4, Brother"
                    className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="svc-issue" className="font-body text-label-sm font-bold text-primary">
                  Describe the Issue or Requirement
                </label>
                <textarea
                  id="svc-issue"
                  rows={4}
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  placeholder="Example: Thread breaking on thick cloth, motor sound, or routine servicing needed."
                  className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-6 py-3 font-body text-label-lg font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary cursor-pointer"
                >
                  Submit Service Request
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
