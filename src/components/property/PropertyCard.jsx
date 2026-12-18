import { Link } from 'react-router-dom';
import { Heart, Camera, MapPin, Maximize2, BedDouble, ShieldCheck, ArrowUpRight } from 'lucide-react';
import ArchitecturalImage from '@/components/common/ArchitecturalImage';
import Badge from '@/components/ui/Badge';
import { formatIndianPrice } from '@/utils/formatCurrency';
import { formatArea } from '@/utils/formatArea';
import { useFavorites } from '@/context/FavoritesContext';
import { useToast } from '@/context/ToastContext';
import { resolveMediaUrl } from '@/utils/resolveMediaUrl';

export default function PropertyCard({ property, layout = 'grid' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToast } = useToast();
  const saved = isFavorite(property._id);

  const coverImage = property.coverImage || property.images?.[0];
  const coverUrl = resolveMediaUrl(coverImage?.url);
  const photoCount = property.images?.length || 0;
  const isRentOrLease = property.transactionType === 'rent' || property.transactionType === 'lease';
  const priceDisplay = isRentOrLease
    ? formatIndianPrice(property.rent, { compact: false, suffix: '/ month' })
    : formatIndianPrice(property.price);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavorite(property._id);
    addToast({
      title: added ? 'Saved to Favourites' : 'Removed from Favourites',
      description: property.title,
      variant: 'info',
      duration: 2800,
    });
  };

  const isList = layout === 'list';

  return (
    <article
      className={`group overflow-hidden rounded-sm border border-ivory-200 bg-white transition-all duration-400 ease-luxury hover:border-gold-500/60 hover:shadow-card ${
        isList ? 'flex flex-col md:flex-row' : 'flex flex-col'
      }`}
    >
      {/* Image */}
      <Link
        to={`/properties/${property.slug}`}
        className={`relative block overflow-hidden ${isList ? 'md:w-80 lg:w-96 shrink-0' : 'w-full'}`}
      >
        <ArchitecturalImage
          src={coverUrl}
          alt={coverImage?.altText || coverImage?.alt || property.title}
          aspectClass={isList ? 'aspect-[4/3] md:h-full' : 'aspect-[4/3]'}
          imgClassName="transition-transform duration-600 ease-luxury group-hover:scale-[1.03]"
        />

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <Badge variant="navy">{property.transactionType}</Badge>
          {property.verificationStatus === 'verified' && (
            <Badge variant="gold-dark">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Verified
            </Badge>
          )}
          {property.isSampleData && <Badge variant="sample">Sample Preview</Badge>}
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={saved ? 'Remove from favourites' : 'Save to favourites'}
          aria-pressed={saved}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
            saved
              ? 'border-gold-400 bg-navy-900 text-gold-400'
              : 'border-white/50 bg-navy-950/60 text-white hover:bg-navy-900 hover:text-gold-400'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.6} />
        </button>

        {/* Photo Count */}
        {photoCount > 0 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[2px] bg-navy-950/75 px-2.5 py-1 text-[11px] font-medium text-ivory-50">
            <Camera className="h-3 w-3 text-gold-400" aria-hidden="true" />
            {photoCount}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-700">
            <span>{property.propertyTypeLabel || property.propertyType}</span>
            <span className="text-charcoal-500 capitalize">
              {property.availabilityStatus?.replace('_', ' ')}
            </span>
          </div>

          <Link to={`/properties/${property.slug}`} className="mt-2 block">
            <h3 className="font-display text-h5 font-semibold text-navy-900 transition-colors group-hover:text-gold-700 line-clamp-2">
              {property.title}
            </h3>
          </Link>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-charcoal-600">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-700" strokeWidth={1.6} />
            <span>
              {property.locality}, {property.city}
            </span>
          </p>

          <p className="mt-4 font-display text-2xl font-semibold text-navy-900">{priceDisplay}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-200 pt-4 text-xs text-charcoal-700">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-charcoal-500" strokeWidth={1.5} />
              {property.areaUnit === 'sqyd' && property.plotAreaSqYd
                ? formatArea(property.plotAreaSqYd, 'sqyd')
                : formatArea(property.carpetArea, 'sqft')}
            </span>
            {property.bedrooms > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5 text-charcoal-500" strokeWidth={1.5} />
                {property.bedrooms} BHK
              </span>
            )}
          </div>

          <Link
            to={`/properties/${property.slug}`}
            className="inline-flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 transition-colors hover:text-gold-700"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
