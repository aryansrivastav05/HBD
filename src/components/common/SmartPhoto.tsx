import { useState } from 'react';
import { Camera } from 'lucide-react';

interface SmartPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  placeholderHint?: string;
  placeholderLabel?: string;
  eager?: boolean;
}

/**
 * Displays Kanishka's real photograph from `public/images/`.
 * If a photo hasn't been placed in that folder yet, gracefully renders
 * an aesthetic coquette scrapbook placeholder card with the exact path.
 */
export function SmartPhoto({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover object-center',
  placeholderHint,
  placeholderLabel = 'Add photo here',
  eager = false,
}: SmartPhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center text-center p-5 overflow-hidden select-none ${className}`}
        style={{
          background:
            'linear-gradient(145deg, #FCEFF3 0%, #FFF8F0 52%, #EFE8F6 100%)',
        }}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-2.5 rounded-lg border border-dashed border-dusty-rose/45 pointer-events-none"
          aria-hidden="true"
        />
        <div className="w-11 h-11 rounded-full bg-white/80 border border-dusty-rose/30 flex items-center justify-center text-deep-rose shadow-sm mb-3">
          <Camera className="w-5 h-5" strokeWidth={1.6} />
        </div>
        <span className="font-hand text-xl text-deep-rose leading-snug">
          {placeholderLabel}
        </span>
        {placeholderHint && (
          <span className="mt-1.5 text-[11px] font-body text-soft-brown/70 bg-white/70 px-2.5 py-1 rounded-full border border-dusty-rose/20 max-w-[92%] truncate">
            {placeholderHint}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={`w-full h-full ${imgClassName} ${className}`}
    />
  );
}

