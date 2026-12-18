import { useState } from 'react';

/**
 * Architectural image wrapper with skeleton loading and an SVG architectural
 * elevation fallback so a broken image icon is never displayed.
 */
export default function ArchitecturalImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(!src);

  return (
    <div className={`relative overflow-hidden bg-ivory-100 ${aspectClass} ${className}`}>
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-ivory-100"
        />
      )}

      {!errored && src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt || 'Architectural property elevation'}
          className="flex h-full w-full flex-col items-center justify-center bg-navy-900/95 p-6 text-center"
        >
          <svg
            viewBox="0 0 120 72"
            fill="none"
            className="h-16 w-28 text-gold-400/70"
            aria-hidden="true"
          >
            <rect x="8" y="24" width="44" height="40" stroke="currentColor" strokeWidth="1.2" />
            <rect x="52" y="12" width="60" height="52" stroke="currentColor" strokeWidth="1.2" />
            <path d="M4 24L30 8L56 24" stroke="#F8F7F4" strokeOpacity="0.6" strokeWidth="1.2" />
            <line x1="66" y1="26" x2="98" y2="26" stroke="currentColor" strokeWidth="1" />
            <line x1="66" y1="38" x2="98" y2="38" stroke="currentColor" strokeWidth="1" />
            <line x1="66" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="mt-2 font-sans text-[10px] uppercase tracking-[0.2em] text-gold-400/80">
            MG REALTY · Ahmedabad
          </span>
        </div>
      )}
    </div>
  );
}
