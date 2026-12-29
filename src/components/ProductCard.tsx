import { MessageCircle } from 'lucide-react';
import { getProductWhatsAppUrl } from '../config/store';
import { formatProductPrice, type ProductRecord } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: ProductRecord;
  onViewDetails: (slug: string) => void;
  showTag?: boolean;
}

export function ProductCard({ product, onViewDetails, showTag = true }: ProductCardProps) {
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];
  const priceText = formatProductPrice(product.price);
  const originalPriceText =
    typeof product.originalPrice === 'number' &&
    typeof product.price === 'number' &&
    product.originalPrice > product.price
      ? formatProductPrice(product.originalPrice)
      : null;

  return (
    <article className="group/card flex h-full flex-col justify-between overflow-hidden rounded-md border border-outline bg-surface transition-all duration-300 ease-out hover:-translate-y-1 hover:border-outline-strong hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <button
        type="button"
        onClick={() => onViewDetails(product.slug)}
        className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-surface-secondary p-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        aria-label={`View details for ${product.productName}`}
      >
        {showTag && product.bestseller && (
          <span className="absolute top-2.5 left-2.5 z-10 rounded-sm bg-accent px-2 py-0.5 font-body text-label-sm font-bold text-on-accent">
            Bestseller
          </span>
        )}
        {showTag && !product.bestseller && product.featured && (
          <span className="absolute top-2.5 left-2.5 z-10 rounded-sm bg-primary px-2 py-0.5 font-body text-label-sm font-bold text-on-primary">
            Featured
          </span>
        )}

        {/* Primary image */}
        <SafeImage
          src={primaryImage?.url}
          alt={primaryImage?.alt || product.productName}
          fallbackLabel={product.productName}
          fadeIn={!secondaryImage}
          className={`h-full w-full rounded-sm object-contain transition-all duration-300 ease-out ${
            secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.03]'
          }`}
        />

        {/* Secondary image revealed on desktop hover */}
        {secondaryImage && (
          <SafeImage
            src={secondaryImage.url}
            alt={secondaryImage.alt}
            fallbackLabel={product.productName}
            fadeIn={false}
            className="pointer-events-none absolute inset-0 h-full w-full rounded-sm bg-surface-secondary object-contain p-3 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
          />
        )}
      </button>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-center justify-between gap-2 text-label-sm font-bold text-on-surface-muted">
          <span className="truncate uppercase tracking-wide">{product.brand}</span>
          {product.images.length > 1 && (
            <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums">
              {product.images.length} views
            </span>
          )}
        </div>
        <h3 className="font-body text-title-md font-bold text-primary">
          <button
            type="button"
            onClick={() => onViewDetails(product.slug)}
            className="text-left hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
          >
            {product.productName}
          </button>
        </h3>
        <p className="font-body text-label-sm text-on-surface-muted">{product.category}</p>
        <div className="mt-auto flex flex-wrap items-baseline gap-2 pt-2">
          <span className="font-mono text-mono-md font-medium tabular-nums text-primary">
            {priceText}
          </span>
          {originalPriceText && (
            <span className="font-mono text-label-sm tabular-nums text-on-surface-muted line-through">
              {originalPriceText}
            </span>
          )}
        </div>
      </div>

      <footer className="grid grid-cols-1 gap-2 p-4 pt-0 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onViewDetails(product.slug)}
          className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-primary bg-surface px-3 py-2 font-body text-label-sm font-bold text-primary transition-colors duration-150 hover:bg-surface-secondary whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          View Details
        </button>
        <a
          href={getProductWhatsAppUrl(product.productName)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-whatsapp px-3 py-2 font-body text-label-sm font-bold text-on-whatsapp transition-opacity duration-150 hover:opacity-90 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </footer>
    </article>
  );
}
