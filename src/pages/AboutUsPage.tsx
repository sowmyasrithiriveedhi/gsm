import { ArrowRight, BadgeCheck, History, Store, Wrench } from 'lucide-react';
import { IMAGES, MILESTONES, STORE_INFO } from '../data/catalog';
import { CATALOGUE_BRANDS } from '../data/products';
import type { AppRoute } from '../components/Layout';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { StoreLocationSection } from '../components/StoreLocationSection';

interface AboutUsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  return (
    <div className="bg-surface">
      {/* Intro Hero */}
      <section className="border-b border-outline bg-surface-secondary py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-12 lg:px-6">
          <Reveal immediate direction="up" distance={16} className="flex flex-col gap-4 lg:col-span-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-label-sm font-bold text-on-surface-muted"
            >
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="hover:text-primary hover:underline cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-primary">About Us</span>
            </nav>
            <span className="inline-flex w-fit items-center rounded-sm bg-accent px-3 py-1 font-body text-label-sm font-bold text-on-accent">
              Serving Nellore Since {STORE_INFO.established}
            </span>
            <h1 className="font-headline text-display-lg-mobile font-bold text-primary text-balance md:text-display-lg">
              Over Three Decades of Sewing Machine Expertise
            </h1>
            <p className="max-w-prose font-body text-body-lg text-on-surface">
              Founded in 1989 on Truck Road near Gandhi Bomma, Gopal Sewing Machines has been
              Nellore’s trusted destination for domestic sewing machines, commercial tailoring
              equipment, genuine spare parts, and honest repair service.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'products' })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-6 py-3 font-body text-label-lg font-bold text-on-accent hover:bg-primary hover:text-on-primary cursor-pointer"
              >
                <span>Browse Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="inline-flex min-h-[44px] items-center rounded-md border border-primary bg-surface px-6 py-3 font-body text-label-lg font-bold text-primary hover:bg-surface-muted cursor-pointer"
              >
                Visit Showroom
              </button>
            </div>
          </Reveal>

          <Reveal immediate direction="right" distance={18} delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-outline bg-surface">
              <SafeImage
                src={IMAGES.hero}
                alt="Gopal Sewing Machines dealership showcase"
                fallbackLabel="Gopal Sewing Machines Since 1989"
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="border-b border-outline py-12">
        <StaggerGroup
          staggerDelay={0.07}
          className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 md:grid-cols-3 lg:px-6"
        >
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col gap-3 rounded-md border border-outline bg-surface p-6">
              <div className="w-fit rounded-md bg-accent-soft p-2.5 text-primary">
                <Store className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-body text-title-lg font-bold text-primary">Sales &amp; Guidance</h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Side-by-side comparison of home, zig-zag, manual, overlock, embroidery, and
                direct-drive industrial models suited to your budget and fabric work.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col gap-3 rounded-md border border-outline bg-surface p-6">
              <div className="w-fit rounded-md bg-accent-soft p-2.5 text-primary">
                <BadgeCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-body text-title-lg font-bold text-primary">Genuine Spare Parts</h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Dedicated counter stocking servo motors, bobbin cases, shuttle hooks, presser
                feet, needles, belts, and electric boards across major brands.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col gap-3 rounded-md border border-outline bg-surface p-6">
              <div className="w-fit rounded-md bg-accent-soft p-2.5 text-primary">
                <Wrench className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-body text-title-lg font-bold text-primary">After-Sales Service</h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Dependable local repair, calibration, and routine maintenance so your household or
                boutique machine keeps stitching smoothly for years.
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Milestones */}
      <section className="border-b border-outline bg-surface-secondary py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="mb-8 flex items-center gap-3">
            <History className="h-6 w-6 text-primary" aria-hidden="true" />
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Our Journey
            </h2>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          >
            {MILESTONES.map((step) => (
              <StaggerItem key={step.year} className="h-full">
                <div className="flex h-full flex-col gap-2 rounded-md border border-outline bg-surface p-6">
                  <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                    {step.year}
                  </span>
                  <h3 className="font-body text-title-md font-bold text-primary">{step.title}</h3>
                  <p className="font-body text-body-md text-on-surface-muted">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Brands */}
      <section className="border-b border-outline py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal>
            <h2 className="mb-6 font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Brands We Deal With
            </h2>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.055}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {CATALOGUE_BRANDS.map((brand) => (
              <StaggerItem key={brand.id} className="h-full">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'products', brand: brand.id })
                  }
                  className="flex h-full w-full flex-col gap-1 rounded-md border border-outline bg-surface-secondary p-5 text-left transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:bg-surface hover:shadow-sm motion-reduce:hover:translate-y-0 cursor-pointer"
                >
                  <span className="font-body text-title-lg font-bold tracking-wider text-primary">
                    {brand.label}
                  </span>
                  <span className="font-body text-body-md text-on-surface-muted">
                    {brand.tagline}
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <StoreLocationSection
        onSendEnquiry={() => onNavigate({ page: 'contact' })}
        bgClassName="bg-surface-secondary"
      />
    </div>
  );
}
