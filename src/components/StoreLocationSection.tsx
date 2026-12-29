import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { Reveal } from './Reveal';

interface StoreLocationSectionProps {
  onSendEnquiry: () => void;
  title?: string;
  bgClassName?: string;
}

export function StoreLocationSection({
  onSendEnquiry,
  title = 'Visit Our Store',
  bgClassName = 'bg-surface-secondary',
}: StoreLocationSectionProps) {
  return (
    <section className={`${bgClassName} py-12 lg:py-14`}>
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <Reveal>
          <h2 className="mb-8 font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
            {title}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <Reveal
            direction="left"
            distance={18}
            className="flex flex-col justify-between gap-5 rounded-md border border-outline bg-surface p-6 lg:col-span-5"
          >
            <div className="flex flex-col gap-4">
              <h3 className="font-body text-headline-md font-bold text-primary">
                {STORE_INFO.name}
              </h3>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <p className="font-body text-body-md text-on-surface">{STORE_INFO.address}</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-body text-label-sm font-bold text-on-surface-muted">
                    Phone (Placeholder)
                  </p>
                  <p className="font-mono text-mono-md font-medium tabular-nums text-primary">
                    {STORE_INFO.phoneDisplay}
                  </p>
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
              <div className="border-t border-outline pt-3 text-body-md text-on-surface-muted">
                <p>{STORE_INFO.hours}</p>
                <p className="text-label-sm">{STORE_INFO.hoursSunday}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 font-body text-label-lg font-bold text-on-accent transition-colors duration-150 hover:bg-primary hover:text-on-primary whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <button
                type="button"
                onClick={onSendEnquiry}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-primary bg-surface px-5 py-2.5 font-body text-label-lg font-bold text-primary transition-colors duration-150 hover:bg-surface-secondary whitespace-nowrap cursor-pointer"
              >
                Send Enquiry
              </button>
            </div>
          </Reveal>

          <Reveal
            direction="right"
            distance={18}
            delay={0.08}
            className="min-h-72 overflow-hidden rounded-md border border-outline bg-surface lg:col-span-7"
          >
            <iframe
              src={STORE_INFO.mapsEmbedUrl}
              title="Gopal Sewing Machines Store Location Map"
              className="h-full min-h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
