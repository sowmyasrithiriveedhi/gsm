import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { HomepageCategorySection } from '../data/homepageCatalogue';
import { CatalogueModelCard } from './CatalogueModelCard';
import { Reveal } from './Reveal';

interface CategoryProductCarouselProps {
  section: HomepageCategorySection;
  onViewDetails: (slug: string) => void;
}

export function CategoryProductCarousel({
  section,
  onViewDetails,
}: CategoryProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const tolerance = 2;
    setCanScrollLeft(el.scrollLeft > tolerance);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - tolerance);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => updateScrollState();
    el.addEventListener('scroll', handleScroll, { passive: true });

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(el);
    }
    window.addEventListener('resize', updateScrollState);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollState);
      observer?.disconnect();
    };
  }, [updateScrollState, section.items.length]);

  const scrollByDirection = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const step = Math.max(el.clientWidth * 0.62, 260);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const hasOverflow = canScrollLeft || canScrollRight;

  return (
    <section
      id={section.sectionId}
      className="scroll-mt-24 border-b border-outline bg-surface py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary text-balance md:text-headline-lg">
              {section.title}
            </h2>
            <div className="mt-2 h-[2px] w-12 bg-accent" aria-hidden="true" />
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="font-body text-label-sm font-bold text-on-surface-muted tabular-nums">
              {section.items.length} {section.items.length === 1 ? 'model' : 'models'}
            </span>

            {hasOverflow && (
              <div className="hidden items-center gap-2 lg:flex">
                <button
                  type="button"
                  onClick={() => scrollByDirection('prev')}
                  disabled={!canScrollLeft}
                  aria-label={`Scroll ${section.title} left`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-outline-strong bg-surface text-primary transition-colors duration-150 hover:border-primary hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-outline-strong disabled:hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByDirection('next')}
                  disabled={!canScrollRight}
                  aria-label={`Scroll ${section.title} right`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-outline-strong bg-surface text-primary transition-colors duration-150 hover:border-primary hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-outline-strong disabled:hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            ref={scrollRef}
            role="region"
            aria-label={`${section.title} product carousel`}
            tabIndex={0}
            className="no-scrollbar flex flex-nowrap items-stretch gap-3 overflow-x-auto pb-1 snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md"
          >
            {section.items.map((item) => (
              <div
                key={item.id}
                className="flex shrink-0 snap-start w-[56%] sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]"
              >
                <div className="w-full h-full">
                  <CatalogueModelCard
                    item={item}
                    onViewDetails={onViewDetails}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
