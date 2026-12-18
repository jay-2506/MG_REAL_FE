import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import ArchitecturalImage from '@/components/common/ArchitecturalImage';
import { resolveMediaUrl } from '@/utils/resolveMediaUrl';

export default function GalleryLightbox({ images = [], title = 'Property Gallery' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const safeImages = images.length > 0 ? images : [{ id: 'fallback', url: '', alt: title }];
  const current = safeImages[activeIndex] || safeImages[0];

  const prev = useCallback(() => {
    setActiveIndex((i) => (i === 0 ? safeImages.length - 1 : i - 1));
  }, [safeImages.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i === safeImages.length - 1 ? 0 : i + 1));
  }, [safeImages.length]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen, prev, next]);

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (delta > 40) prev();
    if (delta < -40) next();
    setTouchStartX(null);
  };

  return (
    <div className="space-y-3">
      {/* Main 3:2 Hero Gallery */}
      <div
        className="relative overflow-hidden rounded-sm border border-ivory-200 bg-navy-900"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <ArchitecturalImage
          src={resolveMediaUrl(current.url)}
          alt={current.altText || current.alt || title}
          aspectClass="aspect-[3/2]"
          priority
        />

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-navy-950/70 p-2.5 text-ivory-50 transition-colors hover:bg-navy-900"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-navy-950/70 p-2.5 text-ivory-50 transition-colors hover:bg-navy-900"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-sm bg-navy-950/80 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-navy-900"
        >
          <Expand className="h-3.5 w-3.5 text-gold-400" />
          View Fullscreen ({activeIndex + 1}/{safeImages.length})
        </button>
      </div>

      {/* Thumbnails */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
          {safeImages.map((img, idx) => (
            <button
              key={img.id || idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View photograph ${idx + 1}`}
              className={`overflow-hidden rounded-sm border transition-all ${
                idx === activeIndex
                  ? 'border-navy-900 ring-2 ring-gold-400'
                  : 'border-ivory-200 opacity-75 hover:opacity-100'
              }`}
            >
              <ArchitecturalImage
                src={resolveMediaUrl(img.url)}
                alt={img.altText || img.alt || `${title} view ${idx + 1}`}
                aspectClass="aspect-[3/2]"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Property Gallery"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-navy-950/95 p-4 sm:p-8"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between text-ivory-50">
            <span className="font-sans text-xs uppercase tracking-[0.16em] text-gold-400">
              {title} · {activeIndex + 1} / {safeImages.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen gallery"
              className="rounded-sm p-2 text-ivory-50 hover:bg-ivory-50/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-4">
            <ArchitecturalImage
              src={resolveMediaUrl(current.url)}
              alt={current.altText || current.alt || title}
              aspectClass="aspect-[3/2] w-full max-h-[75vh]"
              imgClassName="object-contain bg-navy-950"
            />
            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photograph"
                  className="absolute left-2 rounded-full bg-navy-900/80 p-3 text-ivory-50 hover:bg-navy-800"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="absolute right-2 rounded-full bg-navy-900/80 p-3 text-ivory-50 hover:bg-navy-800"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
