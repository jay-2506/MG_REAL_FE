import { Helmet } from 'react-helmet-async';
import { getSiteUrl, toAbsoluteUrl } from '@/utils/seoSchemas';

const DEFAULT_TITLE = 'MG REALTY — Luxury Real Estate Advisory | Gandhinagar & Ahmedabad';
const DEFAULT_DESCRIPTION =
  'MG REALTY is a discreet, customer-first real estate brokerage and property advisory in Gandhinagar and Ahmedabad, Gujarat. Find Your Space. Build Your Future.';
const DEFAULT_KEYWORDS =
  'MG REALTY, luxury real estate Gandhinagar, luxury homes Ahmedabad, Bodakdev properties, SG Highway commercial real estate, GIFT City advisory';

export default function SEOHead({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath = '/',
  noIndex = false,
  ogType = 'website',
  ogImage = '',
  ogImageAlt = 'MG REALTY — Luxury Real Estate Advisory',
  structuredData = null,
}) {
  const siteUrl = getSiteUrl();
  const fullTitle = title ? `${title} | MG REALTY` : DEFAULT_TITLE;
  const metaDesc = description || DEFAULT_DESCRIPTION;
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const resolvedOgImage = toAbsoluteUrl(ogImage || '/icon-512x512.png');

  const schemas = Array.isArray(structuredData)
    ? structuredData.filter(Boolean)
    : structuredData
      ? [structuredData]
      : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />
      <meta
        name="robots"
        content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />

      <meta property="og:type" content={ogType} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="MG REALTY" />
      <meta property="og:image" content={resolvedOgImage} />
      <meta property="og:image:alt" content={ogImageAlt || fullTitle} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={resolvedOgImage} />

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
