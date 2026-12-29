import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { ProductImage } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductImageGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const safeImages = images.length > 0 ? images : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [productName, images]);

  const goPrev = useCallback(() => {
    if (safeImages.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  }, [safeImages.length]);

  const goNext = useCallback(() => {
    if (safeImages.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % safeImages.length);
  }, [safeImages.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, goNext, goPrev]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null || safeImages.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 45) goPrev();
    if (delta < -45) goNext();
    touchStartX.current = null;
  };

  const current = safeImages[activeIndex];
  if (!current) return null;

  return (
    <div className="flex flex-col gap-3">
      {/* Main Stage */}
      <div
        className="group relative overflow-hidden rounded-lg border border-outline bg-surface-secondary"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="relative flex aspect-[4/3] w-full items-center justify-center bg-surface p-3 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:p-5"
          aria-label={`Open fullscreen view of ${current.alt}`}
        >
          <SafeImage
            src={current.url}
            alt={current.alt}
            fallbackLabel={productName}
            className="h-full w-full rounded-sm object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </button>

        {/* Fullscreen Trigger */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open fullscreen image viewer"
          className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-md border border-outline bg-surface/95 text-primary shadow-sm transition-colors hover:border-primary hover:bg-accent cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Prev / Next Arrows */}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous product image"
              className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-outline bg-surface/95 text-primary shadow-sm transition-colors hover:border-primary hover:bg-accent cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next product image"
              className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-outline bg-surface/95 text-primary shadow-sm transition-colors hover:border-primary hover:bg-accent cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Caption Bar */}
        <div className="flex items-center justify-between gap-3 border-t border-outline bg-surface-secondary px-4 py-2.5 text-label-sm">
          <span className="font-body font-bold text-primary">{current.label}</span>
          <span className="font-mono font-medium tabular-nums text-on-surface-muted">
            {activeIndex + 1} / {safeImages.length}
          </span>
        </div>
      </div>

      {/* Subtle placeholder hint when applicable */}
      {current.isPlaceholder && (
        <p className="font-body text-label-sm text-on-surface-muted">
          Reference placeholder view — ask on WhatsApp for live showroom photos of this model.
        </p>
      )}

      {/* Thumbnails */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
          {safeImages.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${img.label}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}: ${img.label}`}
                aria-current={isSelected ? 'true' : undefined}
                className={`overflow-hidden rounded-md border bg-surface p-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'border-2 border-primary ring-1 ring-accent'
                    : 'border-outline opacity-80 hover:border-primary hover:opacity-100'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface-secondary">
                  <SafeImage
                    src={img.url}
                    alt={img.alt}
                    fallbackLabel={img.label}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="mt-1 block truncate px-0.5 text-center font-body text-[11px] font-bold text-on-surface-muted">
                  {img.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} fullscreen image viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-primary/95 text-on-primary"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between gap-4 border-b border-outline-strong/30 px-4 py-3 lg:px-6">
            <div className="min-w-0">
              <p className="truncate font-headline text-title-lg font-bold text-on-primary">
                {productName}
              </p>
              <p className="font-body text-label-sm text-accent">
                {current.label} · {activeIndex + 1} / {safeImages.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen image viewer"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-outline-strong/40 bg-primary text-on-primary transition-colors hover:bg-accent hover:text-primary cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 lg:p-10">
            <div className="flex h-full w-full max-w-5xl items-center justify-center rounded-lg bg-surface p-3 sm:p-6">
              <SafeImage
                src={current.url}
                alt={current.alt}
                fallbackLabel={productName}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>

            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-4 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-outline-strong/50 bg-primary/90 text-on-primary transition-colors hover:bg-accent hover:text-primary cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute top-1/2 right-4 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-outline-strong/50 bg-primary/90 text-on-primary transition-colors hover:bg-accent hover:text-primary cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {safeImages.length > 1 && (
            <div className="flex items-center justify-center gap-3 border-t border-outline-strong/30 px-4 py-3">
              {safeImages.map((img, idx) => (
                <button
                  key={`lb-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View image ${idx + 1}: ${img.label}`}
                  className={`h-14 w-20 overflow-hidden rounded border bg-surface p-1 transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'border-2 border-accent opacity-100'
                      : 'border-outline-strong/40 opacity-60 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img.url}
                    alt={img.alt}
                    fallbackLabel={img.label}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
