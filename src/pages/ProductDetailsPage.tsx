import { ArrowLeft, CheckCircle2, Phone } from 'lucide-react';
import { getProductWhatsAppUrl, STORE_CONFIG } from '../config/store';
import {
  formatProductPrice,
  getProductBySlug,
  getRelatedProducts,
} from '../data/products';
import type { AppRoute } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { ProductImageGallery } from '../components/ProductImageGallery';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ProductDetailsPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

export function ProductDetailsPage({ slug, onNavigate }: ProductDetailsPageProps) {
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 text-center lg:px-6">
        <p className="font-mono text-title-md font-bold uppercase tracking-widest text-accent">
          404 · Not Found
        </p>
        <h1 className="mt-2 font-headline text-display-lg-mobile font-bold text-primary md:text-headline-lg">
          Product Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-md font-body text-body-md text-on-surface-muted">
          We couldn&rsquo;t find a product matching <span className="font-mono text-primary">&ldquo;{slug}&rdquo;</span> in our catalogue. Browse our full collection or contact us on WhatsApp for assistance.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'products' })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-6 py-3 font-body text-label-lg font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Browse All Products</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex min-h-[44px] items-center rounded-md border border-primary bg-surface px-6 py-3 font-body text-label-lg font-bold text-primary transition-colors hover:bg-surface-secondary cursor-pointer"
          >
            Go to Homepage
          </button>
        </div>
      </section>
    );
  }

  const related = getRelatedProducts(product, 4);
  const priceText = formatProductPrice(product.price);
  const originalPriceText =
    typeof product.originalPrice === 'number' &&
    typeof product.price === 'number' &&
    product.originalPrice > product.price
      ? formatProductPrice(product.originalPrice)
      : null;

  return (
    <div className="bg-surface">
      {/* Breadcrumb bar */}
      <div className="border-b border-outline bg-surface-secondary py-4">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-label-sm font-bold text-on-surface-muted"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-primary hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products' })}
              className="hover:text-primary hover:underline cursor-pointer"
            >
              All Products
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products', category: product.category })}
              className="hover:text-primary hover:underline cursor-pointer"
            >
              {product.category}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-primary">{product.productName}</span>
          </nav>
        </div>
      </div>

      {/* Product Showcase Split */}
      <section className="border-b border-outline py-10 lg:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-12 lg:px-6">
          {/* Gallery Column */}
          <Reveal immediate direction="up" distance={14} className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <ProductImageGallery
                images={product.images}
                productName={product.productName}
              />
            </div>
          </Reveal>

          {/* Details & Enquiry Column */}
          <Reveal immediate direction="up" distance={16} delay={0.08} className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-label-sm font-bold text-on-surface-muted">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'products', brand: product.brand })}
                  className="uppercase tracking-wide text-primary hover:underline cursor-pointer"
                >
                  {product.brand}
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'products', category: product.category })}
                  className="hover:text-primary hover:underline cursor-pointer"
                >
                  {product.category}
                </button>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    product.availability === 'In Stock'
                      ? 'text-success'
                      : 'text-on-surface-muted'
                  }
                >
                  {product.availability}
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile font-bold text-primary text-balance md:text-headline-lg">
                {product.productName}
              </h1>

              <div className="mt-1 flex flex-wrap items-baseline gap-3">
                <p className="font-mono text-title-lg font-medium tabular-nums text-primary">
                  {priceText}
                </p>
                {originalPriceText && (
                  <p className="font-mono text-body-md tabular-nums text-on-surface-muted line-through">
                    {originalPriceText}
                  </p>
                )}
              </div>

              <p className="mt-2 font-body text-body-lg leading-relaxed text-on-surface">
                {product.description}
              </p>
            </div>

            {/* Enquiry Actions */}
            <div className="flex flex-wrap gap-3 rounded-md border border-outline bg-surface-secondary p-5">
              <a
                href={getProductWhatsAppUrl(product.productName)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 font-body text-label-lg font-bold text-on-whatsapp transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={STORE_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-primary bg-surface px-5 py-3 font-body text-label-lg font-bold text-primary transition-colors hover:bg-surface-muted whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Store</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-accent px-5 py-2.5 font-body text-label-lg font-bold text-on-accent transition-colors hover:bg-primary hover:text-on-primary cursor-pointer"
              >
                Request Callback or In-Store Demo
              </button>
            </div>

            {/* Features */}
            <div>
              <h2 className="mb-3 font-body text-title-lg font-bold text-primary">
                Key Features
              </h2>
              <ul className="flex flex-col gap-2.5">
                {product.features.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-md text-on-surface"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications */}
            <div className="border-t border-outline pt-5">
              <h2 className="mb-2.5 font-body text-title-md font-bold text-primary">
                Ideal Applications
              </h2>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-2 font-body text-body-md text-on-surface-muted"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specifications */}
            <div className="border-t border-outline pt-5">
              <h2 className="mb-3 font-body text-title-lg font-bold text-primary">
                Technical Specifications
              </h2>
              <div className="overflow-hidden rounded-md border border-outline">
                <table className="w-full text-left">
                  <tbody className="divide-y divide-outline">
                    {product.specifications.map((spec) => (
                      <tr key={spec.label} className="odd:bg-surface-secondary even:bg-surface">
                        <th
                          scope="row"
                          className="w-2/5 px-4 py-3 font-body text-label-sm font-bold text-on-surface-muted"
                        >
                          {spec.label}
                        </th>
                        <td className="px-4 py-3 font-mono text-mono-md font-medium tabular-nums text-primary">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-surface-secondary py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Related Products
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products', category: product.category })}
              className="font-body text-label-lg font-bold text-primary hover:underline cursor-pointer"
            >
              View More →
            </button>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {related.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <ProductCard
                  product={item}
                  onViewDetails={(nextSlug) => onNavigate({ page: 'product', slug: nextSlug })}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
}
