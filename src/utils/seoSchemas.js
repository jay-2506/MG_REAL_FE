import { MG_OFFICE } from '@/data/brandOffice';
import { resolveMediaUrl } from '@/utils/resolveMediaUrl';

export function getSiteUrl() {
  const configured = import.meta.env.VITE_APP_URL;
  if (configured) return configured.replace(/\/+$/, '');
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return 'http://localhost:5173';
}

export function toAbsoluteUrl(pathOrUrl = '') {
  if (!pathOrUrl) return `${getSiteUrl()}/icon-512x512.png`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalized}`;
}

export function buildRealEstateAgentSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'MG REALTY',
    url: siteUrl,
    logo: `${siteUrl}/icon-512x512.png`,
    image: `${siteUrl}/icon-512x512.png`,
    telephone: MG_OFFICE.phone,
    email: MG_OFFICE.email,
    description:
      'Premium real-estate brokerage and property consultancy serving Gandhinagar, Ahmedabad, and GIFT City, Gujarat, India.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${MG_OFFICE.officeNumber}, ${MG_OFFICE.floor}, ${MG_OFFICE.building}`,
      addressLocality: MG_OFFICE.city,
      addressRegion: MG_OFFICE.state,
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Gandhinagar' },
      { '@type': 'City', name: 'Ahmedabad' },
      { '@type': 'Place', name: 'GIFT City' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
  };
}

export function buildBreadcrumbSchema(items = []) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path ? `${siteUrl}${item.path.startsWith('/') ? item.path : `/${item.path}`}` : siteUrl,
    })),
  };
}

export function buildPropertyStructuredData(property) {
  if (!property) return null;

  const siteUrl = getSiteUrl();
  const propertyUrl = `${siteUrl}/properties/${property.slug}`;
  const isRentOrLease = property.transactionType === 'rent' || property.transactionType === 'lease';
  const amount = isRentOrLease ? property.rent : property.price;
  const imageUrls = (property.images || [])
    .map((img) => resolveMediaUrl(img?.url))
    .filter(Boolean)
    .map((url) => toAbsoluteUrl(url));

  const placeSchema = {
    '@context': 'https://schema.org',
    '@type': property.segment === 'commercial' ? 'Place' : 'Residence',
    name: property.title,
    description: property.description,
    url: propertyUrl,
    image: imageUrls.length > 0 ? imageUrls : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.address || property.locality,
      addressLocality: property.locality,
      addressRegion: property.city || 'Gujarat',
      addressCountry: 'IN',
    },
    ...(property.carpetArea
      ? {
          floorSize: {
            '@type': 'QuantitativeValue',
            value: property.carpetArea,
            unitCode: 'FTK',
            unitText: property.areaUnit || 'sq ft',
          },
        }
      : {}),
    ...(property.segment === 'residential' && property.bedrooms
      ? { numberOfBedrooms: property.bedrooms }
      : {}),
    ...(property.segment === 'residential' && property.bathrooms
      ? { numberOfBathroomsTotal: property.bathrooms }
      : {}),
  };

  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: propertyUrl,
    datePosted: property.createdAt || undefined,
    image: imageUrls.length > 0 ? imageUrls : undefined,
    offers: {
      '@type': 'Offer',
      url: propertyUrl,
      price: amount || 0,
      priceCurrency: 'INR',
      availability:
        property.availabilityStatus === 'available'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/LimitedAvailability',
      seller: {
        '@type': 'RealEstateAgent',
        name: 'MG REALTY',
        url: siteUrl,
      },
    },
  };

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: property.title, path: `/properties/${property.slug}` },
  ]);

  return [offerSchema, placeSchema, breadcrumbs];
}
