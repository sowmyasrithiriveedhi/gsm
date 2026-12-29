import { useState } from 'react';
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
  CATALOGUE_BRANDS,
  CATALOGUE_CATEGORIES,
  getProductsBySectionGroup,
  PRODUCTS_DB,
  type CatalogueCategory,
  type ProductRecord,
} from '../data/products';
import type { AppRoute } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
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

interface ProductShelfProps {
  title: string;
  subtitle: string;
  products: ProductRecord[];
  viewAllLabel?: string;
  onViewAll: () => void;
  onViewProduct: (slug: string) => void;
  bgClassName: 'bg-surface' | 'bg-surface-secondary';
}

function ProductShelf({
  title,
  subtitle,
  products,
  viewAllLabel = 'View All →',
  onViewAll,
  onViewProduct,
  bgClassName,
}: ProductShelfProps) {
  if (products.length === 0) return null;

  return (
    <section className={`border-b border-outline py-12 lg:py-14 ${bgClassName}`}>
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <Reveal className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              {title}
            </h2>
            <p className="mt-1 font-body text-body-md text-on-surface-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="w-fit font-body text-label-lg font-bold text-primary hover:underline cursor-pointer"
          >
            {viewAllLabel}
          </button>
        </Reveal>
        <StaggerGroup
          staggerDelay={0.07}
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((product) => (
            <StaggerItem key={product.id} className="h-full">
              <ProductCard
                product={product}
                onViewDetails={onViewProduct}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [showAllCategories, setShowAllCategories] = useState(false);

  const visibleCategories = showAllCategories
    ? CATALOGUE_CATEGORIES
    : CATALOGUE_CATEGORIES.slice(0, 8);

  const popularProducts = PRODUCTS_DB.filter((p) => p.bestseller && p.featured).slice(0, 4);
  const popularFallback =
    popularProducts.length === 4
      ? popularProducts
      : PRODUCTS_DB.filter((p) => p.bestseller).slice(0, 4);

  const homeMachines = getProductsBySectionGroup('home', 4);
  const industrialMachines = getProductsBySectionGroup('industrial', 4);
  const embroideryMachines = getProductsBySectionGroup('embroidery', 4);
  const overlockMachines = getProductsBySectionGroup('overlock', 4);
  const specialPurposeMachines = getProductsBySectionGroup('special-purpose', 4);
  const accessoriesAndParts = getProductsBySectionGroup('accessories', 4);
  const recentlyAdded = PRODUCTS_DB.filter((p) => p.recentlyAdded).slice(0, 4);

  const openProduct = (slug: string) => onNavigate({ page: 'product', slug });

  return (
    <>
      {/* Hero Banner */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 lg:grid-cols-12 lg:px-6 lg:py-16">
          <Reveal immediate direction="up" distance={16} className="flex flex-col gap-5 lg:col-span-6">
            <div>
              <span className="inline-flex items-center rounded-sm bg-accent px-3 py-1 font-body text-label-sm font-bold text-on-accent">
                Established 1989 • Nellore
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile font-bold text-primary text-balance md:text-display-lg">
              Your Perfect Sewing Partner Starts Here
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

      {/* Featured Brands */}
      <section className="border-b border-outline bg-surface-secondary py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Featured Brands
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products' })}
              className="w-fit font-body text-label-lg font-bold text-primary hover:underline cursor-pointer"
            >
              Browse All Brands →
            </button>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.055}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          >
            {CATALOGUE_BRANDS.map((brand) => (
              <StaggerItem key={brand.id}>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'products', brand: brand.id })}
                  className="flex min-h-[64px] w-full items-center justify-center rounded-md border border-outline bg-surface px-4 py-4 text-center transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:shadow-sm motion-reduce:hover:translate-y-0 cursor-pointer"
                >
                  <span className="font-body text-title-md font-bold tracking-wider text-primary whitespace-nowrap">
                    {brand.label}
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Explore Our 12 Categories */}
      <section className="border-b border-outline bg-surface py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
                Explore Our Categories
              </h2>
              <p className="mt-1 font-body text-body-md text-on-surface-muted">
                Browse {CATALOGUE_CATEGORIES.length} dedicated categories covering home, industrial,
                embroidery, overlock, motors, accessories and spare parts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="w-fit font-body text-label-lg font-bold text-primary hover:underline cursor-pointer"
            >
              {showAllCategories
                ? 'Show First 8'
                : `View All ${CATALOGUE_CATEGORIES.length} Categories →`}
            </button>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.045}
            className="grid grid-cols-2 items-stretch gap-5 sm:grid-cols-3 lg:grid-cols-4"
          >
            {visibleCategories.map((category) => (
              <StaggerItem key={category.id} className="h-full">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'products', category: category.id })}
                  className="group flex h-full w-full flex-col justify-between gap-3 rounded-md border border-outline bg-surface-secondary p-4 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary hover:bg-surface hover:shadow-md motion-reduce:hover:translate-y-0 cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-outline bg-surface">
                    <SafeImage
                      src={category.image}
                      alt={category.imageAlt}
                      fallbackLabel={category.label}
                      className="h-full w-full object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div>
                    <h3 className="font-body text-title-md font-bold text-primary">
                      {category.label}
                    </h3>
                    <p className="mt-1 line-clamp-2 font-body text-body-md text-on-surface-muted">
                      {category.bestFor}
                    </p>
                    <p className="mt-1.5 font-body text-label-sm font-bold text-primary">
                      Explore Category →
                    </p>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Machine Type Comparison Spotlight */}
          <Reveal delay={0.08} className="mt-10 rounded-md border border-outline bg-surface-secondary p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="flex items-center gap-2 font-headline text-headline-md font-bold text-primary">
                  <BookOpen className="h-5 w-5 text-accent" aria-hidden="true" />
                  <span>Understanding Machine Types at a Glance</span>
                </h3>
                <p className="mt-1 font-body text-body-md text-on-surface-muted">
                  Compare manual, electric, computerized, overlock, and direct-drive industrial
                  machines before visiting our store.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'guide' })}
                className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-md bg-accent px-4 py-2 font-body text-label-sm font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary whitespace-nowrap cursor-pointer"
              >
                <span>Open Full Machine Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

      {/* Popular Sewing Machines */}
      <ProductShelf
        title="Popular Sewing Machines"
        subtitle="Customer favorites across home tailoring, boutiques, and industrial setups."
        products={popularFallback}
        viewAllLabel="View Full Catalogue →"
        onViewAll={() => onNavigate({ page: 'products' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface-secondary"
      />

      {/* Home Sewing Machines */}
      <ProductShelf
        title="Home Sewing Machines"
        subtitle="Reliable domestic electric and multi-stitch models from Usha, Singer, and Brother."
        products={homeMachines}
        viewAllLabel="View All Home Machines →"
        onViewAll={() => onNavigate({ page: 'products', category: 'Home Sewing Machines' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface"
      />

      {/* Industrial Sewing Machines */}
      <ProductShelf
        title="Industrial Sewing Machines"
        subtitle="High-speed direct-drive lockstitch machines from Jack and Usha."
        products={industrialMachines}
        viewAllLabel="View All Industrial →"
        onViewAll={() => onNavigate({ page: 'products', category: 'Industrial Sewing Machines' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface-secondary"
      />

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

      {/* Embroidery Machines */}
      <ProductShelf
        title="Embroidery Machines"
        subtitle="Single-head, multi-needle, and double-head solutions for bridal blouses and logos."
        products={embroideryMachines}
        viewAllLabel="View All Embroidery →"
        onViewAll={() => onNavigate({ page: 'products', category: 'Embroidery Machines' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface"
      />

      {/* Overlock Machines */}
      <ProductShelf
        title="Overlock Machines"
        subtitle="3-thread, 4-thread, and 5-thread sergers from Jack and allied brands."
        products={overlockMachines}
        viewAllLabel="View All Overlock →"
        onViewAll={() => onNavigate({ page: 'products', category: 'Overlock Machines' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface-secondary"
      />

      {/* Special-Purpose Machines */}
      <ProductShelf
        title="Special-Purpose Machines"
        subtitle="Zigzag, buttonhole, button-stitching, bartack, walking-foot, and finishing units."
        products={specialPurposeMachines}
        viewAllLabel="View Buttonhole & Specialty →"
        onViewAll={() => onNavigate({ page: 'products', category: 'Buttonhole Machines' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface"
      />

      {/* Sewing Machine Accessories & Spares */}
      <ProductShelf
        title="Sewing Machine Accessories & Parts"
        subtitle="Servo motors, direct-drive units, bobbin cases, needles, presser feet, belts, and oil."
        products={accessoriesAndParts}
        viewAllLabel="View All Accessories →"
        onViewAll={() => onNavigate({ page: 'products', category: 'Sewing Machine Accessories' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface-secondary"
      />

      {/* Recently Added Products */}
      <ProductShelf
        title="Recently Added Products"
        subtitle="Fresh additions now available for store enquiry and order booking."
        products={recentlyAdded}
        viewAllLabel="Sort by Recently Added →"
        onViewAll={() => onNavigate({ page: 'products', sort: 'recent' })}
        onViewProduct={openProduct}
        bgClassName="bg-surface"
      />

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
