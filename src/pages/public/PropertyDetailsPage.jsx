import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, MapPin, ShieldCheck, Check, Building2, FileText } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import SampleDataNotice from '@/components/common/SampleDataNotice';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import GalleryLightbox from '@/components/property/GalleryLightbox';
import LeadCapturePanel from '@/components/property/LeadCapturePanel';
import PropertyMap from '@/components/property/PropertyMap';
import SimilarProperties from '@/components/property/SimilarProperties';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { formatIndianPrice, formatFullIndianCurrency } from '@/utils/formatCurrency';
import { formatArea } from '@/utils/formatArea';
import { resolveMediaUrl } from '@/utils/resolveMediaUrl';
import { buildPropertyStructuredData } from '@/utils/seoSchemas';
import { useFavorites } from '@/context/FavoritesContext';
import { useToast } from '@/context/ToastContext';
import { fetchPublicPropertyBySlug } from '@/services/propertyService';

export default function PropertyDetailsPage() {
  const { slug } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToast } = useToast();

  const sampleMatch = SAMPLE_PROPERTIES.find((p) => p.slug === slug) || null;
  const [property, setProperty] = useState(sampleMatch);
  const [loading, setLoading] = useState(!sampleMatch);

  useEffect(() => {
    let active = true;
    if (sampleMatch) {
      setProperty(sampleMatch);
      setLoading(false);
      return () => {
        active = false;
      };
    }

    setLoading(true);
    fetchPublicPropertyBySlug(slug)
      .then((liveProp) => {
        if (active) setProperty(liveProp);
      })
      .catch(() => {
        if (active) setProperty(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, sampleMatch]);

  if (loading) {
    return (
      <div className="container-luxury py-16 space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="aspect-[3/2] w-full max-w-4xl" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container-luxury py-24 text-center">
        <p className="eyebrow-light">Property Unavailable</p>
        <h1 className="mt-3 font-display text-h2 text-navy-900">Listing Not Found</h1>
        <p className="mt-3 text-sm text-charcoal-600">
          This property may have been archived or its reference URL changed.
        </p>
        <Link to="/properties" className="mt-6 inline-block">
          <Button variant="primary">Return to Properties</Button>
        </Link>
      </div>
    );
  }

  const saved = isFavorite(property._id);
  const isRentOrLease = property.transactionType === 'rent' || property.transactionType === 'lease';
  const headlinePrice = isRentOrLease
    ? formatIndianPrice(property.rent, { compact: false, suffix: '/ month' })
    : formatIndianPrice(property.price);
  const exactPrice = isRentOrLease
    ? formatFullIndianCurrency(property.rent)
    : formatFullIndianCurrency(property.price);

  const similar = SAMPLE_PROPERTIES.filter(
    (p) => p._id !== property._id && p.segment === property.segment
  ).slice(0, 3);

  const coverImg = property.coverImage || property.images?.[0];
  const ogImageUrl = resolveMediaUrl(coverImg?.url);
  const seoTitle = property.seo?.metaTitle || `${property.title} · ${property.locality}`;
  const seoDescription = property.seo?.metaDescription || property.description;
  const structuredData = buildPropertyStructuredData(property);

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={`${property.title}, ${property.locality}, ${property.propertyType}, ${property.segment} property, MG REALTY, Gandhinagar, Ahmedabad`}
        canonicalPath={`/properties/${property.slug}`}
        ogImage={ogImageUrl}
        ogImageAlt={coverImg?.altText || coverImg?.alt || property.title}
        structuredData={structuredData}
      />

      <div className="bg-ivory-50 py-10 sm:py-14 pb-28 lg:pb-16">
        <div className="container-luxury">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Properties', to: '/properties' },
              { label: property.locality, to: `/properties?locality=${encodeURIComponent(property.locality)}` },
              { label: property.title },
            ]}
          />

          {property.isSampleData && <SampleDataNotice className="mt-6" />}

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-10">
              <GalleryLightbox images={property.images} title={property.title} />

              {/* Title & Asking Price Block */}
              <div className="rounded-sm border border-ivory-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="navy">{property.transactionType}</Badge>
                    <Badge variant="ivory">
                      {property.propertyTypeLabel || property.category?.name || property.propertyType}
                    </Badge>
                    {property.verificationStatus === 'verified' && (
                      <Badge variant="gold-outline">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Verified
                      </Badge>
                    )}
                    {property.isSampleData && <Badge variant="sample">Sample Preview</Badge>}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const added = toggleFavorite(property._id);
                      addToast({
                        title: added ? 'Saved to Favourites' : 'Removed from Favourites',
                        description: property.title,
                      });
                    }}
                    className="inline-flex items-center gap-2 rounded-sm border border-ivory-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-900 hover:border-navy-900"
                  >
                    <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-navy-900 text-navy-900' : ''}`} />
                    {saved ? 'Saved' : 'Save'}
                  </button>
                </div>

                <h1 className="mt-4 font-display text-h1 font-medium text-navy-900">
                  {property.title}
                </h1>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-charcoal-600">
                  <MapPin className="h-4 w-4 text-gold-700" />
                  {property.address}
                </p>

                <div className="mt-6 flex flex-wrap items-baseline gap-4 border-t border-ivory-200 pt-5">
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
                    {headlinePrice}
                  </span>
                  <span className="text-xs text-charcoal-600">
                    ({exactPrice}
                    {property.maintenance ? ` · Maintenance: ${formatFullIndianCurrency(property.maintenance)}/mo` : ''})
                  </span>
                </div>
              </div>

              {/* Key Specifications Grid */}
              <div className="rounded-sm border border-ivory-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-h4 font-semibold text-navy-900">
                  Property Specifications
                </h2>
                <dl className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                      Carpet Area
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-navy-900">
                      {formatArea(property.carpetArea, 'sqft', { includeConversion: true })}
                    </dd>
                  </div>
                  {property.builtUpArea > 0 && (
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                        Built-Up Area
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy-900">
                        {formatArea(property.builtUpArea, 'sqft')}
                      </dd>
                    </div>
                  )}
                  {property.plotAreaSqYd > 0 && (
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                        Plot Area
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy-900">
                        {formatArea(property.plotAreaSqYd, 'sqyd', { includeConversion: true })}
                      </dd>
                    </div>
                  )}
                  {property.bedrooms > 0 && (
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                        Configuration
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy-900">
                        {property.bedrooms} Bedrooms · {property.bathrooms} Bathrooms
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                      Floor
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-navy-900">
                      {property.floor || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                      Furnishing
                    </dt>
                    <dd className="mt-1 text-sm font-semibold capitalize text-navy-900">
                      {property.furnishing?.replace('_', ' ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                      Possession Status
                    </dt>
                    <dd className="mt-1 text-sm font-semibold capitalize text-navy-900">
                      {property.possessionStatus?.replace(/_/g, ' ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                      RERA Registration
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-navy-900">
                      {property.reraNumber || 'Provided upon official listing verification'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                      Documentation
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-charcoal-700">
                      {property.documentationStatus || 'Subject to verification'}
                    </dd>
                  </div>
                </dl>

                {/* Commercial Details if applicable */}
                {property.commercialDetails && (
                  <div className="mt-8 border-t border-ivory-200 pt-6">
                    <h3 className="flex items-center gap-2 font-display text-h5 font-semibold text-navy-900">
                      <Building2 className="h-4 w-4 text-gold-700" />
                      Commercial &amp; Lease Specifications
                    </h3>
                    <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 text-sm">
                      <div>
                        <dt className="text-xs text-charcoal-500">Frontage</dt>
                        <dd className="font-semibold text-navy-900">
                          {property.commercialDetails.frontageFt} ft.
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-charcoal-500">Reserved Parking</dt>
                        <dd className="font-semibold text-navy-900">
                          {property.commercialDetails.parkingSlots} bays
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-charcoal-500">Permitted Usage</dt>
                        <dd className="font-semibold text-navy-900">
                          {property.commercialDetails.permittedUse}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-charcoal-500">Lease Terms</dt>
                        <dd className="font-semibold text-navy-900">
                          {property.commercialDetails.leaseTerms}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-charcoal-500">Lock-in Period</dt>
                        <dd className="font-semibold text-navy-900">
                          {property.commercialDetails.lockInMonths
                            ? `${property.commercialDetails.lockInMonths} Months`
                            : 'Not applicable'}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="rounded-sm border border-ivory-200 bg-white p-6 sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-h4 font-semibold text-navy-900">
                  <FileText className="h-4 w-4 text-gold-700" />
                  Architectural Overview
                </h2>
                <p className="mt-4 max-w-prose leading-relaxed text-charcoal-700">
                  {property.description}
                </p>

                {property.amenities?.length > 0 && (
                  <div className="mt-8 border-t border-ivory-200 pt-6">
                    <h3 className="font-display text-h5 font-semibold text-navy-900">
                      Key Amenities
                    </h3>
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {property.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2.5 text-sm text-charcoal-800">
                          <Check className="h-4 w-4 shrink-0 text-gold-700" strokeWidth={2} />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <PropertyMap
                locality={property.locality}
                city={property.city}
                coordinates={property.coordinates}
              />
            </div>

            {/* Right Sticky Lead Panel */}
            <aside className="lg:col-span-4">
              <LeadCapturePanel property={property} />
            </aside>
          </div>

          <SimilarProperties properties={similar} />
        </div>
      </div>
    </>
  );
}
