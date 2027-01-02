import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Cog,
  Headset,
  History,
  Settings,
  Shirt,
  SlidersHorizontal,
  Star,
  Store,
  Wrench,
} from 'lucide-react';
import {
  IMAGES,
  MACHINE_COMPARISON_ROWS,
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '../data/catalog';
import {
  HOME_PRODUCT_SECTIONS,
  HOME_TRUSTED_BRANDS,
} from '../data/homepageCatalogue';
import type { CatalogueCategory } from '../data/products';
import { CategoryProductCarousel } from '../components/CategoryProductCarousel';
import type { AppRoute } from '../components/Layout';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { StoreLocationSection } from '../components/StoreLocationSection';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const SERVICE_ICONS = {
  build: Wrench,
  tune: SlidersHorizontal,
  precision: Cog,
  settings: Settings,
};

const WHY_ICONS = {
  history: History,
  storefront: Store,
  checkroom: Shirt,
  verified: BadgeCheck,
  handyman: Wrench,
  support_agent: Headset,
};

const COMPARISON_CATEGORY_MAP: Record<string, CatalogueCategory> = {
  Manual: 'Manual Sewing Machines',
  Electric: 'Electric Sewing Machines',
  Computerized: 'Boutique and Tailoring Machines',
  Industrial: 'Industrial Sewing Machines',
  Overlock: 'Overlock Machines',
  Embroidery: 'Embroidery Machines',
  'Industrial Zig-Zag': 'Zigzag Machines',
  'Bag Closer': 'Industrial Sewing Machines',
  Buttonhole: 'Buttonhole Machines',
};

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function HomePage({ onNavigate }: HomePageProps) {
  const openProduct = (slug: string) => onNavigate({ page: 'product', slug });

  return (
    <>
      {/* 1. Hero Banner (Preserved) */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 lg:grid-cols-12 lg:px-6 lg:py-16">
          <Reveal
            immediate
            direction="up"
            distance={16}
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <div>
              <span className="inline-flex items-center rounded-sm bg-accent px-3 py-1 font-body text-label-sm font-bold text-on-accent">
                Established 1989 • Nellore
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile font-bold text-primary text-balance md:text-display-lg">
              Your Perfect Sewing Machine Dealer
            </h1>
            <p className="max-w-prose font-body text-body-lg text-on-surface text-pretty">
              Explore quality sewing machines, trusted brands and reliable service at Gopal
              Sewing Machines.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'products' })}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 font-body text-label-lg font-bold text-on-accent transition-colors duration-150 hover:bg-primary hover:text-on-primary whitespace-nowrap cursor-pointer"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-primary bg-surface px-6 py-3 font-body text-label-lg font-bold text-primary transition-colors duration-150 hover:bg-surface-secondary whitespace-nowrap cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </Reveal>

          <Reveal immediate direction="right" distance={20} delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-outline bg-surface-secondary">
              <SafeImage
                src="/src/assets/images/hero_usha_jack_combined_1798471951124.jpg"
                alt="USHA and JACK F6 direct-drive industrial lockstitch sewing machines at Gopal Sewing Machines"
                fallbackLabel="USHA & JACK F6 Sewing Machines"
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Showroom Product Category Carousels (Directly below Hero) */}
      {HOME_PRODUCT_SECTIONS.map((section) => (
        <CategoryProductCarousel
          key={section.id}
          section={section}
          onViewDetails={openProduct}
        />
      ))}

      {/* 3. Our Trusted Brands */}
      <section className="border-b border-outline bg-surface-secondary py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-primary text-balance md:text-headline-lg">
                Our Trusted Brands
              </h2>
              <div className="mt-2 h-[2px] w-12 bg-accent" aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products' })}
              className="w-fit font-body text-label-lg font-bold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse All Products →
            </button>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.03}
            className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7"
          >
            {HOME_TRUSTED_BRANDS.map((brand) => (
              <StaggerItem key={brand.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (brand.catalogueBrand) {
                      onNavigate({ page: 'products', brand: brand.catalogueBrand });
                    } else {
                      scrollToSection(brand.targetSectionId);
                    }
                  }}
                  aria-label={
                    brand.catalogueBrand
                      ? `Browse ${brand.name} products`
                      : `Jump to ${brand.name} section`
                  }
                  className="flex h-[68px] w-full items-center justify-center rounded-md border border-outline bg-surface px-4 py-3 text-center transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="font-body text-title-md font-black tracking-[0.08em] uppercase text-primary whitespace-nowrap">
                    {brand.name}
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Preserved Existing Homepage Sections */}

      {/* Machine Type Comparison Spotlight */}
      <section className="border-b border-outline bg-surface py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="rounded-md border border-outline bg-surface-secondary p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="flex items-center gap-2 font-headline text-headline-md font-bold text-primary">
                  <BookOpen className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>Understanding Machine Types at a Glance</span>
                </h2>
                <p className="mt-1 font-body text-body-md text-on-surface-muted">
                  Compare manual, electric, computerized, overlock, and direct-drive industrial
                  machines before visiting our store.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'guide' })}
                className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-md bg-accent px-4 py-2 font-body text-label-sm font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Full Machine Guide</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-x-auto rounded-md border border-outline bg-surface">
              <table className="w-full min-w-[680px] text-left">
                <thead>
                  <tr className="border-b border-outline bg-surface-muted">
                    <th className="px-4 py-2.5 font-body text-label-sm font-bold text-primary">
                      Type
                    </th>
                    <th className="px-4 py-2.5 font-body text-label-sm font-bold text-primary">
                      Primary Use
                    </th>
                    <th className="px-4 py-2.5 font-body text-label-sm font-bold text-primary">
                      Speed
                    </th>
                    <th className="px-4 py-2.5 font-body text-label-sm font-bold text-primary">
                      Best For
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  {MACHINE_COMPARISON_ROWS.slice(0, 6).map((row) => (
                    <tr
                      key={row.type}
                      onClick={() =>
                        onNavigate({
                          page: 'products',
                          category: COMPARISON_CATEGORY_MAP[row.category] || 'All',
                        })
                      }
                      className="cursor-pointer transition-colors hover:bg-accent-soft/50"
                    >
                      <td className="px-4 py-2.5 font-body text-body-md font-bold text-primary whitespace-nowrap">
                        {row.type}
                      </td>
                      <td className="px-4 py-2.5 font-body text-body-md text-on-surface-muted">
                        {row.primaryUse}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-mono-md font-medium tabular-nums text-primary whitespace-nowrap">
                        {row.typicalSpeed}
                      </td>
                      <td className="px-4 py-2.5 font-body text-body-md text-primary whitespace-nowrap">
                        {row.bestFor} →
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dark Promotional Banner */}
      <section className="bg-primary text-on-primary">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 lg:grid-cols-12 lg:px-6 lg:py-16">
          <Reveal direction="left" distance={20} className="flex flex-col gap-4 lg:col-span-6">
            <span className="inline-block w-fit rounded-sm bg-accent px-3 py-1 font-body text-label-sm font-bold text-on-accent">
              Home • Boutique • Industrial
            </span>
            <h2 className="font-headline text-headline-lg-mobile font-bold text-on-primary text-balance md:text-display-lg">
              Quality Machines. Reliable Performance.
            </h2>
            <p className="max-w-prose font-body text-body-lg text-surface-muted">
              Find the right sewing machine for your home, boutique or business with honest
              guidance and Nellore workshop support.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'products' })}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 font-body text-label-lg font-bold text-on-accent transition-colors duration-150 hover:bg-surface hover:text-primary whitespace-nowrap cursor-pointer"
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
          <Reveal direction="right" distance={20} delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-outline-strong/40 bg-surface">
              <SafeImage
                src={IMAGES.promoIndustrial}
                alt="Industrial computerized lockstitch sewing machine"
                fallbackLabel="Industrial Sewing Machine"
                className="h-64 w-full object-contain p-3 sm:h-80"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-outline bg-surface-secondary py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Complete Sewing Machine Solutions
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'services' })}
              className="inline-flex min-h-[44px] w-fit items-center justify-center rounded-md bg-accent px-5 py-2.5 font-body text-label-lg font-bold text-on-accent transition-colors duration-150 hover:bg-primary hover:text-on-primary whitespace-nowrap cursor-pointer"
            >
              Contact for Service
            </button>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <StaggerItem key={service.id} className="h-full">
                  <article className="flex h-full flex-col gap-3 rounded-md border border-outline bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary hover:shadow-sm motion-reduce:hover:translate-y-0">
                    <div className="w-fit rounded-md bg-accent-soft p-2.5 text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-body text-title-lg font-bold text-primary">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface">{service.summary}</p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-b border-outline bg-surface py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal>
            <h2 className="mb-8 font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Why Choose Gopal Sewing Machines?
            </h2>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.055}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div className="flex h-full items-start gap-3 rounded-md border border-outline bg-surface-secondary p-5">
                    <div className="shrink-0 rounded-sm bg-accent p-2 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-body text-title-md font-bold text-primary">{item.title}</h3>
                      <p className="mt-1 font-body text-body-md text-on-surface-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="border-b border-outline bg-surface-secondary py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="mb-8">
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              What Our Customers Say
            </h2>
            <p className="mt-1 font-body text-label-sm font-bold text-on-surface-muted">
              Placeholder review slots — replace with verified customer testimonials.
            </p>
          </Reveal>
          <StaggerGroup staggerDelay={0.08} className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <StaggerItem key={review.id} className="h-full">
                <article className="flex h-full flex-col justify-between gap-4 rounded-md border border-outline bg-surface p-6">
                  <div>
                    <div
                      className="mb-3 flex items-center gap-1 text-accent"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-accent text-accent"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="font-body text-body-md text-on-surface">
                      &ldquo;[Sample Placeholder Review] {review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="border-t border-outline pt-3">
                    <p className="font-body text-title-md font-bold text-primary">{review.name}</p>
                    <p className="font-body text-label-sm font-bold text-on-surface-muted">
                      {review.role}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Visit Our Store */}
      <StoreLocationSection onSendEnquiry={() => onNavigate({ page: 'contact' })} />
    </>
  );
}
