import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CATALOGUE_BRANDS,
  CATALOGUE_CATEGORIES,
  PRODUCTS_DB,
  type CatalogueCategory,
} from '../data/products';
import type { AppRoute } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';

interface AllProductsPageProps {
  initialCategory?: CatalogueCategory | 'All';
  initialBrand?: string;
  initialQuery?: string;
  initialSort?: string;
  onNavigate: (route: AppRoute) => void;
}

type SortOption =
  | 'featured'
  | 'recent'
  | 'name-asc'
  | 'name-desc'
  | 'price-asc'
  | 'price-desc';

type PriceFilter = 'all' | 'enquire' | 'under-15000' | '15000-50000' | 'above-50000';

const PAGE_SIZE = 12;

export function AllProductsPage({
  initialCategory = 'All',
  initialBrand = 'All',
  initialQuery = '',
  initialSort = 'featured',
  onNavigate,
}: AllProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CatalogueCategory | 'All'>(
    initialCategory
  );
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedPrice, setSelectedPrice] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>((initialSort as SortOption) || 'featured');
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All');
    setCurrentPage(1);
  }, [initialCategory]);

  useEffect(() => {
    setSelectedBrand(initialBrand || 'All');
    setCurrentPage(1);
  }, [initialBrand]);

  useEffect(() => {
    setSearchQuery(initialQuery || '');
    setCurrentPage(1);
  }, [initialQuery]);

  useEffect(() => {
    if (initialSort) {
      setSortBy(initialSort as SortOption);
    }
  }, [initialSort]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PRODUCTS_DB.length };
    for (const cat of CATALOGUE_CATEGORIES) {
      counts[cat.id] = PRODUCTS_DB.filter(
        (p) => p.category === cat.id || p.additionalCategories?.includes(cat.id)
      ).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS_DB.filter((product) => {
      if (selectedCategory !== 'All') {
        const inCategory =
          product.category === selectedCategory ||
          product.additionalCategories?.includes(selectedCategory);
        if (!inCategory) return false;
      }

      if (selectedBrand !== 'All') {
        if (product.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
          return false;
        }
      }

      if (selectedPrice !== 'all') {
        if (selectedPrice === 'enquire') {
          if (product.price !== null) return false;
        } else {
          if (product.price === null) return false;
          if (selectedPrice === 'under-15000' && product.price >= 15000) return false;
          if (
            selectedPrice === '15000-50000' &&
            (product.price < 15000 || product.price > 50000)
          )
            return false;
          if (selectedPrice === 'above-50000' && product.price <= 50000) return false;
        }
      }

      if (q) {
        const haystack = [
          product.productName,
          product.brand,
          product.category,
          ...(product.additionalCategories || []),
          product.shortDescription,
          product.description,
          ...product.applications,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.productName.localeCompare(b.productName);
        case 'name-desc':
          return b.productName.localeCompare(a.productName);
        case 'recent': {
          const scoreA = (a.recentlyAdded ? 2 : 0) + (a.featured ? 1 : 0);
          const scoreB = (b.recentlyAdded ? 2 : 0) + (b.featured ? 1 : 0);
          if (scoreB !== scoreA) return scoreB - scoreA;
          return a.productName.localeCompare(b.productName);
        }
        case 'price-asc': {
          if (a.price === null && b.price === null) return a.productName.localeCompare(b.productName);
          if (a.price === null) return 1;
          if (b.price === null) return -1;
          return a.price - b.price;
        }
        case 'price-desc': {
          if (a.price === null && b.price === null) return a.productName.localeCompare(b.productName);
          if (a.price === null) return 1;
          if (b.price === null) return -1;
          return b.price - a.price;
        }
        case 'featured':
        default: {
          const scoreA = (a.featured ? 2 : 0) + (a.bestseller ? 1 : 0);
          const scoreB = (b.featured ? 2 : 0) + (b.bestseller ? 1 : 0);
          if (scoreB !== scoreA) return scoreB - scoreA;
          return a.productName.localeCompare(b.productName);
        }
      }
    });

    return sorted;
  }, [selectedCategory, selectedBrand, selectedPrice, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const activeCategoryInfo = useMemo(
    () =>
      selectedCategory === 'All'
        ? undefined
        : CATALOGUE_CATEGORIES.find((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  const hasFilters =
    selectedCategory !== 'All' ||
    selectedBrand !== 'All' ||
    selectedPrice !== 'all' ||
    searchQuery.trim() !== '';

  const clearAll = () => {
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSelectedPrice('all');
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  const selectCategory = (cat: CatalogueCategory | 'All') => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    setMobileFiltersOpen(false);
  };

  const selectBrand = (brand: string) => {
    setSelectedBrand(brand);
    setCurrentPage(1);
  };

  return (
    <div className="bg-surface-secondary">
      {/* Page Header */}
      <section className="border-b border-outline bg-surface py-10">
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
            <span className="text-primary">All Products</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-headline text-display-lg-mobile font-bold text-primary md:text-headline-lg">
                Complete Sewing Machine Catalogue
              </h1>
              <p className="mt-1 max-w-prose font-body text-body-md text-on-surface-muted">
                Browse {PRODUCTS_DB.length} sewing machines, motors, accessories, and genuine
                spare parts across 12 categories from Usha, Singer, Brother, Jack and more.
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <label htmlFor="catalog-search" className="sr-only">
                Search catalogue
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-muted"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search model, brand, category..."
                className="w-full rounded-md border border-outline-strong bg-surface-secondary py-2.5 pl-9 pr-3 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Main Catalogue Layout (Sidebar + Grid) */}
      <section className="py-8 lg:py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 lg:grid-cols-12 lg:px-6">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((open) => !open)}
              className="flex min-h-[44px] w-full items-center justify-between rounded-md border border-primary bg-surface px-4 py-2.5 font-body text-label-lg font-bold text-primary cursor-pointer"
              aria-expanded={mobileFiltersOpen}
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>
                  Categories &amp; Filters
                  {selectedCategory !== 'All' ? ` (${selectedCategory})` : ''}
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Left Sidebar */}
          <aside
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } flex flex-col gap-5 lg:col-span-3 lg:block`}
          >
            <div className="flex flex-col gap-5 rounded-md border border-outline bg-surface p-4 lg:sticky lg:top-24">
              {/* Category List */}
              <div>
                <h2 className="mb-3 font-body text-label-sm font-bold uppercase tracking-wide text-on-surface-muted">
                  Categories
                </h2>
                <ul className="flex flex-col gap-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => selectCategory('All')}
                      className={`flex min-h-[38px] w-full items-center justify-between rounded-md px-3 py-1.5 text-left font-body text-body-md transition-colors cursor-pointer ${
                        selectedCategory === 'All'
                          ? 'bg-primary font-bold text-on-primary'
                          : 'text-on-surface hover:bg-surface-secondary'
                      }`}
                    >
                      <span>All Categories</span>
                      <span
                        className={`font-mono text-label-sm tabular-nums ${
                          selectedCategory === 'All' ? 'text-accent' : 'text-on-surface-muted'
                        }`}
                      >
                        {categoryCounts.All}
                      </span>
                    </button>
                  </li>
                  {CATALOGUE_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => selectCategory(cat.id)}
                          className={`flex min-h-[38px] w-full items-center justify-between gap-2 rounded-md px-3 py-1.5 text-left font-body text-body-md transition-colors cursor-pointer ${
                            active
                              ? 'bg-primary font-bold text-on-primary'
                              : 'text-on-surface hover:bg-surface-secondary'
                          }`}
                        >
                          <span className="leading-snug">{cat.label}</span>
                          <span
                            className={`shrink-0 font-mono text-label-sm tabular-nums ${
                              active ? 'text-accent' : 'text-on-surface-muted'
                            }`}
                          >
                            {categoryCounts[cat.id]}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Price Filter */}
              <div className="border-t border-outline pt-4">
                <label
                  htmlFor="price-filter"
                  className="mb-2 block font-body text-label-sm font-bold uppercase tracking-wide text-on-surface-muted"
                >
                  Price Range
                </label>
                <select
                  id="price-filter"
                  value={selectedPrice}
                  onChange={(e) => {
                    setSelectedPrice(e.target.value as PriceFilter);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-md border border-outline-strong bg-surface-secondary px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none"
                >
                  <option value="all">All Prices &amp; Enquiries</option>
                  <option value="enquire">Enquire for Price</option>
                  <option value="under-15000">Under ₹15,000</option>
                  <option value="15000-50000">₹15,000 – ₹50,000</option>
                  <option value="above-50000">Above ₹50,000</option>
                </select>
                <p className="mt-2 font-body text-[12px] text-on-surface-muted">
                  Prices are shared on WhatsApp for latest store offers and bundles.
                </p>
              </div>
            </div>
          </aside>

          {/* Right Column: Brand Bar + Toolbar + Grid + Pagination */}
          <div className="flex flex-col gap-5 lg:col-span-9">
            {/* Brand Filters & Sort Toolbar */}
            <div className="flex flex-col gap-4 rounded-md border border-outline bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 font-body text-label-sm font-bold uppercase tracking-wide text-on-surface-muted">
                  Brand:
                </span>
                <button
                  type="button"
                  onClick={() => selectBrand('All')}
                  className={`min-h-[36px] rounded-md border px-3 py-1 font-body text-label-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    selectedBrand === 'All'
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-outline bg-surface-secondary text-on-surface hover:border-primary'
                  }`}
                >
                  All Brands
                </button>
                {CATALOGUE_BRANDS.map((brand) => {
                  const active = selectedBrand.toLowerCase() === brand.id.toLowerCase();
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => selectBrand(brand.id)}
                      className={`min-h-[36px] rounded-md border px-3 py-1 font-body text-label-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'border-accent bg-accent text-on-accent'
                          : 'border-outline bg-surface-secondary text-on-surface hover:border-primary'
                      }`}
                    >
                      {brand.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline pt-3">
                <div className="flex flex-wrap items-center gap-3 text-body-md text-on-surface-muted">
                  <p>
                    Showing{' '}
                    <span className="font-mono font-medium tabular-nums text-primary">
                      {paginatedProducts.length}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono font-medium tabular-nums text-primary">
                      {filteredProducts.length}
                    </span>{' '}
                    {filteredProducts.length === 1 ? 'product' : 'products'}
                    {selectedCategory !== 'All' && (
                      <>
                        {' '}
                        in <span className="font-bold text-primary">{selectedCategory}</span>
                      </>
                    )}
                    {selectedBrand !== 'All' && (
                      <>
                        {' '}
                        by <span className="font-bold text-primary">{selectedBrand}</span>
                      </>
                    )}
                  </p>
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={clearAll}
                      className="inline-flex items-center gap-1 font-body text-label-sm font-bold text-primary hover:underline cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear Filters</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sort-select"
                    className="font-body text-label-sm font-bold text-on-surface-muted whitespace-nowrap"
                  >
                    Sort by
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as SortOption);
                      setCurrentPage(1);
                    }}
                    className="rounded-md border border-outline-strong bg-surface-secondary px-3 py-1.5 font-body text-label-sm font-bold text-primary focus:border-primary focus:bg-surface focus:outline-none"
                  >
                    <option value="featured">Featured &amp; Popular</option>
                    <option value="recent">Recently Added</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Category Summary Banner */}
            {activeCategoryInfo && (
              <div className="flex flex-col justify-between gap-4 rounded-md border border-outline bg-surface p-5 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <h2 className="font-headline text-headline-md font-bold text-primary">
                    {activeCategoryInfo.label}
                  </h2>
                  <p className="mt-1 font-body text-body-md text-on-surface">
                    {activeCategoryInfo.description}
                  </p>
                  <p className="mt-1 font-body text-label-sm font-bold text-on-surface-muted">
                    Best for: <span className="text-primary">{activeCategoryInfo.bestFor}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guide' })}
                  className="inline-flex min-h-[40px] w-fit shrink-0 items-center gap-2 rounded-md border border-primary bg-surface px-4 py-2 font-body text-label-sm font-bold text-primary transition-colors hover:bg-accent whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Machine Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Product Grid */}
            {paginatedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-4 rounded-md border border-outline bg-surface px-6 py-16 text-center">
                <p className="font-headline text-headline-md font-bold text-primary">
                  No matching products found
                </p>
                <p className="max-w-md font-body text-body-md text-on-surface-muted">
                  Try clearing one or more filters. We stock additional variants and spare parts at
                  our Nellore showroom — message us on WhatsApp to verify live availability.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="min-h-[44px] rounded-md bg-accent px-5 py-2.5 font-body text-label-lg font-bold text-on-accent hover:bg-primary hover:text-on-primary cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <StaggerGroup
                  key={`${selectedCategory}-${selectedBrand}-${selectedPrice}-${sortBy}-${safePage}-${searchQuery}`}
                  immediate
                  staggerDelay={0.04}
                  delayChildren={0.02}
                  className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {paginatedProducts.map((product) => (
                    <StaggerItem key={product.id} distance={14} duration={0.42} className="h-full">
                      <ProductCard
                        product={product}
                        onViewDetails={(slug) => onNavigate({ page: 'product', slug })}
                      />
                    </StaggerItem>
                  ))}
                </StaggerGroup>

                {/* Pagination */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Catalogue pagination"
                    className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-outline bg-surface px-4 py-3"
                  >
                    <p className="font-body text-label-sm text-on-surface-muted">
                      Page{' '}
                      <span className="font-mono font-bold tabular-nums text-primary">
                        {safePage}
                      </span>{' '}
                      of{' '}
                      <span className="font-mono font-bold tabular-nums text-primary">
                        {totalPages}
                      </span>
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => {
                          setCurrentPage((p) => Math.max(1, p - 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-outline bg-surface px-3 py-1.5 font-body text-label-sm font-bold text-primary transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Previous</span>
                      </button>

                      {Array.from({ length: totalPages }).map((_, i) => {
                        const pageNum = i + 1;
                        const active = pageNum === safePage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => {
                              setCurrentPage(pageNum);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            aria-current={active ? 'page' : undefined}
                            className={`inline-flex h-[38px] w-[38px] items-center justify-center rounded-md border font-mono text-label-sm font-bold tabular-nums transition-colors cursor-pointer ${
                              active
                                ? 'border-primary bg-primary text-on-primary'
                                : 'border-outline bg-surface text-primary hover:border-primary'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => {
                          setCurrentPage((p) => Math.min(totalPages, p + 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-outline bg-surface px-3 py-1.5 font-body text-label-sm font-bold text-primary transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
