import { ImageOff } from 'lucide-react';
import { getProductWhatsAppUrl } from '../config/store';
import type { HomepageProductEntry } from '../data/homepageCatalogue';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CatalogueModelCardProps {
  item: HomepageProductEntry;
  onViewDetails?: (slug: string) => void;
}

export function CatalogueModelCard({ item, onViewDetails }: CatalogueModelCardProps) {
  const hasDetails = Boolean(item.productSlug && onViewDetails);

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-md border border-outline bg-surface transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-outline-strong hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Consistent white showroom image container */}
      {item.image ? (
        hasDetails ? (
          <button
            type="button"
            onClick={() => onViewDetails!(item.productSlug!)}
            aria-label={`View details for ${item.name}`}
            className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-outline/60 bg-surface p-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:p-4"
          >
            <SafeImage
              src={item.image}
              alt={item.imageAlt || item.name}
              fallbackLabel={item.name}
              className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none"
            />
          </button>
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-outline/60 bg-surface p-3 sm:p-4">
            <SafeImage
              src={item.image}
              alt={item.imageAlt || item.name}
              fallbackLabel={item.name}
              className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
        )
      ) : (
        <div
          className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 border-b border-outline/60 bg-surface-secondary/70 px-3 text-center"
          role="img"
          aria-label={`${item.name} — image pending`}
        >
          <ImageOff className="h-5 w-5 text-outline-strong sm:h-6 sm:w-6" aria-hidden="true" />
          <span className="font-body text-[11px] font-bold text-on-surface-muted sm:text-label-sm">
            Image pending
          </span>
        </div>
      )}

      {/* Exact product name & compact enquiry action */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-2.5 sm:gap-3 sm:p-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-body text-[13px] leading-snug font-bold text-primary sm:text-body-md">
            {hasDetails ? (
              <button
                type="button"
                onClick={() => onViewDetails!(item.productSlug!)}
                className="text-left hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
              >
                {item.name}
              </button>
            ) : (
              item.name
            )}
          </h3>
          {hasDetails && (
            <button
              type="button"
              onClick={() => onViewDetails!(item.productSlug!)}
              className="w-fit font-body text-[11px] font-bold text-on-surface-muted transition-colors hover:text-primary hover:underline cursor-pointer sm:text-label-sm"
            >
              View Details →
            </button>
          )}
        </div>

        <a
          href={getProductWhatsAppUrl(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-[38px] w-full items-center justify-center gap-1 rounded-md bg-whatsapp px-1.5 py-2 font-body text-[10.5px] font-bold text-on-whatsapp transition-opacity duration-150 hover:opacity-90 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp sm:gap-1.5 sm:px-3 sm:text-label-sm"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span className="truncate">Enquire on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
