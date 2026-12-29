import { useState, type FormEvent, type ReactNode } from 'react';
import {
  BadgeCheck,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  IMAGES,
  STORE_INFO,
} from '../data/catalog';
import type { CatalogueCategory } from '../data/products';
import { SafeImage } from './SafeImage';

export type AppRoute =
  | { page: 'home' }
  | {
      page: 'products';
      category?: CatalogueCategory | 'All';
      brand?: string;
      q?: string;
      sort?: string;
    }
  | { page: 'product'; slug: string }
  | { page: 'guide' }
  | { page: 'services' }
  | { page: 'about' }
  | { page: 'contact' };

interface LayoutProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onReplayIntro: () => void;
  children: ReactNode;
}

export function Layout({ route, onNavigate, onReplayIntro, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = headerSearch.trim();
    onNavigate({ page: 'products', q: trimmed || undefined });
    setMobileMenuOpen(false);
  };

  const go = (target: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const isNavActive = (page: AppRoute['page']) => {
    if (page === 'products' && route.page === 'product') return true;
    return route.page === page;
  };

  const navLinkClass = (page: AppRoute['page']) =>
    `font-body text-label-lg font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer pb-1 border-b-2 ${
      isNavActive(page)
        ? 'text-primary border-accent'
        : 'text-on-surface border-transparent hover:text-primary hover:border-outline-strong'
    }`;

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-surface text-on-surface">
      {/* Announcement Bar */}
      <div className="border-b border-outline-strong bg-primary px-4 py-2 text-on-primary">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-center sm:text-left">
          <p className="mx-auto flex items-center gap-2 font-body text-label-sm font-bold sm:mx-0">
            <BadgeCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>{STORE_INFO.shortTagline}</span>
          </p>
          <p className="hidden font-body text-label-sm font-bold text-accent md:block">
            Sales, Spare Parts &amp; Service • {STORE_INFO.locationShort}
          </p>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-outline bg-surface">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 lg:px-6">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              go({ page: 'home' });
              onReplayIntro();
            }}
            className="flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            aria-label="Gopal Sewing Machines Home"
          >
            <SafeImage
              src={IMAGES.logo}
              alt="Gopal Sewing Machines Since 1989"
              variant="logo"
              className="h-14 w-auto object-contain xl:h-16"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-3.5 lg:flex xl:gap-5" aria-label="Primary Navigation">
            <button type="button" onClick={() => go({ page: 'home' })} className={navLinkClass('home')}>
              Home
            </button>

            <button
              type="button"
              onClick={() => go({ page: 'products' })}
              className={navLinkClass('products')}
            >
              All Products
            </button>

            <button
              type="button"
              onClick={() => go({ page: 'guide' })}
              className={navLinkClass('guide')}
            >
              Machine Guide
            </button>
            <button
              type="button"
              onClick={() => go({ page: 'services' })}
              className={navLinkClass('services')}
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => go({ page: 'about' })}
              className={navLinkClass('about')}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => go({ page: 'contact' })}
              className={navLinkClass('contact')}
            >
              Contact Us
            </button>
          </nav>

          {/* Search & Action Controls */}
          <div className="flex shrink-0 items-center gap-2.5">
            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden w-44 items-center xl:flex 2xl:w-56"
            >
              <label htmlFor="header-search" className="sr-only">
                Search products
              </label>
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-on-surface-muted"
                aria-hidden="true"
              />
              <input
                id="header-search"
                type="search"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                placeholder="Search machines..."
                className="w-full rounded-md border border-outline-strong bg-surface-secondary py-2 pl-9 pr-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </form>

            <a
              href={STORE_INFO.phoneHref}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-md border border-primary bg-surface px-3 py-2 font-body text-label-lg font-bold text-primary transition-colors duration-150 hover:bg-surface-secondary whitespace-nowrap sm:inline-flex"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call Us</span>
            </a>

            <a
              href={buildWhatsAppUrl(
                'Hello Gopal Sewing Machines, I would like to enquire about a sewing machine.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Enquiry"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-whatsapp text-on-whatsapp transition-opacity duration-150 hover:opacity-90"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-outline bg-surface text-primary hover:bg-surface-secondary lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-outline bg-surface px-4 py-4 lg:hidden">
            <form onSubmit={handleSearchSubmit} className="relative mb-4 flex items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-on-surface-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                placeholder="Search machines, brands, parts..."
                className="w-full rounded-md border border-outline-strong bg-surface-secondary py-2.5 pl-9 pr-3 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:outline-none"
              />
            </form>
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {(
                [
                  { label: 'Home', target: { page: 'home' } as AppRoute },
                  { label: 'All Products', target: { page: 'products' } as AppRoute },
                  { label: 'Machine Guide', target: { page: 'guide' } as AppRoute },
                  { label: 'Services', target: { page: 'services' } as AppRoute },
                  { label: 'About Us', target: { page: 'about' } as AppRoute },
                  { label: 'Contact Us', target: { page: 'contact' } as AppRoute },
                ] as const
              ).map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => go(item.target)}
                  className={`min-h-[44px] rounded-md px-3 py-2 text-left font-body text-label-lg font-bold cursor-pointer ${
                    isNavActive(item.target.page)
                      ? 'bg-surface-secondary text-primary'
                      : 'text-on-surface hover:bg-surface-secondary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-on-primary">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <div className="w-fit rounded-md bg-surface p-2">
              <SafeImage
                src={IMAGES.logo}
                alt="Gopal Sewing Machines"
                variant="logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="font-body text-body-md text-surface-muted">
              Established in 1989, Gopal Sewing Machines is a trusted dealership in Nellore
              offering domestic and industrial sewing machines, genuine spare parts, and
              reliable repair services.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-4 font-body text-title-md font-bold text-accent">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {(
                [
                  { label: 'Home', target: { page: 'home' } as AppRoute },
                  { label: 'All Products', target: { page: 'products' } as AppRoute },
                  { label: 'Machine Guide', target: { page: 'guide' } as AppRoute },
                  { label: 'Services', target: { page: 'services' } as AppRoute },
                  { label: 'About Us', target: { page: 'about' } as AppRoute },
                  { label: 'Contact Us', target: { page: 'contact' } as AppRoute },
                ] as const
              ).map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => go(item.target)}
                    className="font-body text-body-md text-on-primary transition-colors hover:text-accent cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div>
            <h3 className="mb-4 font-body text-title-md font-bold text-accent">
              Product Categories
            </h3>
            <ul className="flex flex-col gap-2">
              {(
                [
                  { label: 'Home Sewing Machines', cat: 'Home Sewing Machines' },
                  { label: 'Industrial Sewing Machines', cat: 'Industrial Sewing Machines' },
                  { label: 'Embroidery Machines', cat: 'Embroidery Machines' },
                  { label: 'Overlock Machines', cat: 'Overlock Machines' },
                  { label: 'Zigzag & Buttonhole', cat: 'Zigzag Machines' },
                  { label: 'Boutique & Tailoring', cat: 'Boutique and Tailoring Machines' },
                  { label: 'Motors, Accessories & Spares', cat: 'Spare Parts' },
                ] as { label: string; cat: CatalogueCategory }[]
              ).map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => go({ page: 'products', category: item.cat })}
                    className="text-left font-body text-body-md text-on-primary transition-colors hover:text-accent cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="mb-4 font-body text-title-md font-bold text-accent">
              Contact Information
            </h3>
            <ul className="flex flex-col gap-3 font-body text-body-md text-surface-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{STORE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={STORE_INFO.phoneHref} className="font-mono text-mono-md hover:text-accent">
                  {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>WhatsApp: {STORE_INFO.phoneDisplay}</span>
              </li>
              <li>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-accent hover:underline"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-outline-strong/30 px-4 py-4">
          <div className="mx-auto max-w-7xl text-center">
            <p className="font-body text-label-sm font-bold text-surface-muted">
              © 2026 Gopal Sewing Machines. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(
          'Hello Gopal Sewing Machines, I would like to enquire about your sewing machines and services.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-on-whatsapp shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden font-body text-label-lg font-bold sm:inline">
          WhatsApp Enquiry
        </span>
      </a>
    </div>
  );
}
