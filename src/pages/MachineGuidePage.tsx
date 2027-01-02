import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Info,
  Lightbulb,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  MACHINE_COMPARISON_ROWS,
  MACHINE_TYPE_GUIDES,
  USE_CASE_RECOMMENDATIONS,
  type CategoryId,
} from '../data/catalog';
import type { AppRoute } from '../components/Layout';
import type { CatalogueCategory } from '../data/products';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const CATEGORY_MAP: Record<CategoryId, CatalogueCategory> = {
  'Home Sewing': 'Home Sewing Machines',
  Computerized: 'Boutique and Tailoring Machines',
  Electric: 'Electric Sewing Machines',
  Manual: 'Manual Sewing Machines',
  Industrial: 'Industrial Sewing Machines',
  Boutique: 'Boutique and Tailoring Machines',
  Embroidery: 'Embroidery Machines',
  Overlock: 'Overlock Machines',
  'Industrial Zig-Zag': 'Zigzag Machines',
  'Bag Closer': 'Industrial Sewing Machines',
  Buttonhole: 'Buttonhole Machines',
  Accessories: 'Sewing Machine Accessories',
  'Spare Parts': 'Spare Parts',
};

interface MachineGuidePageProps {
  initialSection?: string;
  onNavigate: (route: AppRoute) => void;
}

export function MachineGuidePage({ onNavigate }: MachineGuidePageProps) {
  const [selectedUseCaseId, setSelectedUseCaseId] = useState<string>(
    USE_CASE_RECOMMENDATIONS[0].id
  );
  const [activeGuideId, setActiveGuideId] = useState<string>('all');

  const selectedUseCase =
    USE_CASE_RECOMMENDATIONS.find((u) => u.id === selectedUseCaseId) ||
    USE_CASE_RECOMMENDATIONS[0];

  const visibleGuides =
    activeGuideId === 'all'
      ? MACHINE_TYPE_GUIDES
      : MACHINE_TYPE_GUIDES.filter((g) => g.id === activeGuideId);

  const openCategory = (category: CategoryId) => {
    onNavigate({ page: 'products', category: CATEGORY_MAP[category] });
  };

  return (
    <div className="bg-surface">
      {/* Page Hero */}
      <section className="border-b border-outline bg-surface-secondary py-10 lg:py-14">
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
            <span className="text-primary">Machine Guide</span>
          </nav>
          <span className="inline-flex items-center rounded-sm bg-accent px-3 py-1 font-body text-label-sm font-bold text-on-accent">
            Buying Guide • 10 Machine Types Explained
          </span>
          <h1 className="mt-4 max-w-3xl font-headline text-display-lg-mobile font-bold text-primary text-balance md:text-display-lg">
            Understanding Different Types of Sewing Machines
          </h1>
          <p className="mt-3 max-w-prose font-body text-body-lg text-on-surface-muted">
            Compare manual, electric zig-zag, computerized, boutique, industrial direct-drive,
            overlock, embroidery, bag closer, and buttonhole machines — and choose the exact setup
            for your stitching goals.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#comparison-table"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-body text-label-lg font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary"
            >
              <span>Compare Side by Side</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products' })}
              className="inline-flex min-h-[44px] items-center rounded-md border border-primary bg-surface px-5 py-2.5 font-body text-label-lg font-bold text-primary hover:bg-surface-muted cursor-pointer"
            >
              Browse All Machines
            </button>
          </div>
        </Reveal>
      </section>

      {/* Interactive Use-Case Selector */}
      <section className="border-b border-outline bg-surface py-12">
        <Reveal className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="mb-6 flex items-center gap-2.5">
            <Compass className="h-6 w-6 text-primary" aria-hidden="true" />
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Which Machine Should I Choose?
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {USE_CASE_RECOMMENDATIONS.map((uc) => {
              const active = uc.id === selectedUseCase.id;
              return (
                <button
                  key={uc.id}
                  type="button"
                  onClick={() => setSelectedUseCaseId(uc.id)}
                  className={`min-h-[40px] rounded-md border px-4 py-2 font-body text-label-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline bg-surface-secondary text-on-surface hover:border-primary'
                  }`}
                >
                  {uc.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 rounded-md border border-outline bg-surface-secondary p-6 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-2 lg:col-span-7">
              <h3 className="font-body text-headline-md font-bold text-primary">
                {selectedUseCase.label}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {selectedUseCase.summary}
              </p>
              <div className="mt-2 flex items-start gap-2 rounded-md border border-outline bg-surface p-4">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <p className="font-body text-body-md text-on-surface">{selectedUseCase.advice}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <p className="font-body text-label-sm font-bold uppercase text-on-surface-muted">
                Recommended Categories
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {selectedUseCase.recommendedCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => openCategory(cat)}
                    className="flex min-h-[44px] items-center justify-between gap-2 rounded-md border border-outline-strong bg-surface px-4 py-2.5 text-left font-body text-label-sm font-bold text-primary transition-colors hover:border-primary hover:bg-accent cursor-pointer"
                  >
                    <span>{cat}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section
        id="comparison-table"
        className="border-b border-outline bg-surface-secondary py-12 lg:py-14"
      >
        <Reveal className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="mb-6">
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Quick Comparison by Machine Type
            </h2>
            <p className="mt-1 font-body text-body-md text-on-surface-muted">
              Click any row to view matching models available in our catalog.
            </p>
          </div>

          <div className="overflow-x-auto rounded-md border border-outline bg-surface">
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="border-b border-outline bg-primary text-on-primary">
                  <th scope="col" className="px-4 py-3.5 font-body text-label-sm font-bold">
                    Machine Type
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-body text-label-sm font-bold">
                    Primary Use
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-body text-label-sm font-bold">
                    Motor / Drive
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-body text-label-sm font-bold">
                    Typical Speed
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-body text-label-sm font-bold">
                    Fabric Range
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-body text-label-sm font-bold">
                    Stitch Options
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-body text-label-sm font-bold">
                    Best For
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {MACHINE_COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.type}
                    onClick={() => openCategory(row.category)}
                    className="cursor-pointer transition-colors odd:bg-surface even:bg-surface-secondary hover:bg-accent-soft/60"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-body text-body-md font-bold text-primary whitespace-nowrap"
                    >
                      {row.type}
                    </th>
                    <td className="px-4 py-3.5 font-body text-body-md text-on-surface">
                      {row.primaryUse}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-on-surface-muted">
                      {row.motorDrive}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-mono-md font-medium tabular-nums text-primary whitespace-nowrap">
                      {row.typicalSpeed}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-on-surface-muted">
                      {row.fabricRange}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-on-surface">
                      {row.stitchOptions}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md font-bold text-primary whitespace-nowrap">
                      {row.bestFor} →
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* Detailed Guides per Machine Type */}
      <section className="py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
                Detailed Guide to Every Category
              </h2>
              <p className="mt-1 font-body text-body-md text-on-surface-muted">
                Filter to a single machine type or read through the complete overview below.
              </p>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveGuideId('all')}
              className={`min-h-[38px] rounded-md border px-3.5 py-1.5 font-body text-label-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeGuideId === 'all'
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-outline bg-surface-secondary text-on-surface hover:border-primary'
              }`}
            >
              All Types ({MACHINE_TYPE_GUIDES.length})
            </button>
            {MACHINE_TYPE_GUIDES.map((guide) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveGuideId(guide.id)}
                className={`min-h-[38px] rounded-md border px-3.5 py-1.5 font-body text-label-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  activeGuideId === guide.id
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-outline bg-surface-secondary text-on-surface hover:border-primary'
                }`}
              >
                {guide.category}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-8">
            {visibleGuides.map((guide, index) => (
              <Reveal key={`${activeGuideId}-${guide.id}`} delay={Math.min(index * 0.04, 0.16)} immediate={activeGuideId !== 'all'}>
                <article
                  id={`guide-${guide.id}`}
                  className="overflow-hidden rounded-lg border border-outline bg-surface"
                >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Image & Quick Spec Summary */}
                  <div className="flex flex-col justify-between gap-4 border-b border-outline bg-surface-secondary p-5 lg:col-span-4 lg:border-b-0 lg:border-r">
                    <div className="overflow-hidden rounded-md border border-outline bg-surface">
                      <SafeImage
                        src={guide.image}
                        alt={guide.imageAlt}
                        fallbackLabel={guide.title}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    <dl className="flex flex-col gap-3 rounded-md border border-outline bg-surface p-4 text-body-md">
                      <div>
                        <dt className="font-body text-label-sm font-bold uppercase text-on-surface-muted">
                          Motor / Drive
                        </dt>
                        <dd className="text-primary">{guide.motorType}</dd>
                      </div>
                      <div className="border-t border-outline pt-2.5">
                        <dt className="font-body text-label-sm font-bold uppercase text-on-surface-muted">
                          Typical Speed
                        </dt>
                        <dd className="font-mono text-mono-md font-medium tabular-nums text-primary">
                          {guide.speedRange}
                        </dd>
                      </div>
                      <div className="border-t border-outline pt-2.5">
                        <dt className="font-body text-label-sm font-bold uppercase text-on-surface-muted">
                          Fabric Range
                        </dt>
                        <dd className="text-primary">{guide.fabricRange}</dd>
                      </div>
                      <div className="border-t border-outline pt-2.5">
                        <dt className="font-body text-label-sm font-bold uppercase text-on-surface-muted">
                          Power Requirement
                        </dt>
                        <dd className="text-primary">{guide.powerRequirement}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Editorial Breakdown */}
                  <div className="flex flex-col justify-between gap-5 p-6 lg:col-span-8 lg:p-8">
                    <div className="flex flex-col gap-4">
                      <div>
                        <p className="font-body text-label-sm font-bold text-on-surface-muted">
                          {String(index + 1).padStart(2, '0')}. {guide.category} ·{' '}
                          {guide.popularBrands.join(', ')}
                        </p>
                        <h3 className="mt-1 font-headline text-headline-md font-bold text-primary md:text-headline-lg">
                          {guide.title}
                        </h3>
                        <p className="mt-1 font-body text-title-md text-on-surface-muted">
                          {guide.subtitle}
                        </p>
                      </div>

                      <p className="font-body text-body-md text-on-surface">{guide.overview}</p>

                      <div className="rounded-md border border-outline bg-surface-secondary p-4">
                        <p className="mb-1 flex items-center gap-1.5 font-body text-label-sm font-bold uppercase text-primary">
                          <Info className="h-4 w-4 text-accent" aria-hidden="true" />
                          <span>How It Works</span>
                        </p>
                        <p className="font-body text-body-md text-on-surface-muted">
                          {guide.howItWorks}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                          <h4 className="mb-2 font-body text-label-sm font-bold uppercase text-primary">
                            Key Capabilities
                          </h4>
                          <ul className="flex flex-col gap-2">
                            {guide.keyFeatures.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 font-body text-body-md text-on-surface"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-success"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col gap-4">
                          <div>
                            <h4 className="mb-2 font-body text-label-sm font-bold uppercase text-primary">
                              Ideal For
                            </h4>
                            <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-surface-muted">
                              {guide.bestFor.map((use) => (
                                <li key={use}>• {use}</li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="mb-1.5 font-body text-label-sm font-bold uppercase text-primary">
                              Buying Tips
                            </h4>
                            <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-surface-muted">
                              {guide.buyingTips.map((tip) => (
                                <li key={tip}>• {tip}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <p className="border-t border-outline pt-3 font-body text-body-md text-on-surface-muted">
                        <strong className="text-primary">Popular Example Models:</strong>{' '}
                        {guide.exampleModels.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => openCategory(guide.category)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 font-body text-label-lg font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary cursor-pointer"
                      >
                        <span>View {guide.category} Machines</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Gopal Sewing Machines, I need help choosing a ${guide.category} sewing machine. Please advise on suitable models and pricing.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 font-body text-label-lg font-bold text-on-whatsapp hover:opacity-90"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Ask Our Experts</span>
                      </a>
                    </div>
                  </div>
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
