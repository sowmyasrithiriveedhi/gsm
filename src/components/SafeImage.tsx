import { useEffect, useRef, useState } from 'react';
import { Scissors } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'default' | 'logo';
  /** Set to false when parent classes control opacity (e.g. hover image swap). */
  fadeIn?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'default',
  fadeIn = true,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const shouldFade = variant !== 'logo' && fadeIn;
  const [loaded, setLoaded] = useState(!shouldFade);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
    if (!shouldFade) {
      setLoaded(true);
      return;
    }
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, shouldFade]);

  if (failed) {
    if (variant === 'logo') {
      return (
        <div
          className={`inline-flex items-center gap-2 text-primary ${className}`}
          aria-label={alt}
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-primary text-accent">
            <Scissors className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight text-left">
            <span className="font-headline text-body-md font-bold tracking-tight whitespace-nowrap sm:text-[15px]">
              Gopal Sewing Machines
            </span>
            <span className="font-body text-[10px] font-bold text-on-surface-muted tracking-wider uppercase">
              Since 1989
            </span>
          </span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-secondary via-surface-muted to-accent-soft/40 p-4 text-center text-on-surface-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-outline bg-surface text-primary">
          <Scissors className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-body text-label-sm font-bold text-primary line-clamp-2 max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={variant === 'logo' ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className}${
        shouldFade
          ? ` transition-opacity duration-500 ease-out motion-reduce:transition-none ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`
          : ''
      }`}
    />
  );
}
