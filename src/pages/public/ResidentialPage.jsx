import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import SampleDataNotice from '@/components/common/SampleDataNotice';
import PropertyCard from '@/components/property/PropertyCard';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { buildBreadcrumbSchema } from '@/utils/seoSchemas';
import { fetchPublicProperties } from '@/services/propertyService';

const RESIDENTIAL_COLLECTIONS = [
  { label: 'Apartments & Flats', filter: 'propertyType=apartment', desc: 'Corner residences, sky decks, and gated communities.' },
  { label: 'Villas', filter: 'propertyType=villa', desc: 'Low-density architectural villas in Thaltej, Bodakdev, and Shela.' },
  { label: 'Independent Houses', filter: 'propertyType=independent_house', desc: 'Private bungalows across established West Ahmedabad pockets.' },
  { label: 'Residential Plots', filter: 'propertyType=residential_plot', desc: 'Gated NA/NOC plots measured in sq. yd. for custom homes.' },
  { label: 'New Projects', filter: 'propertyType=new_project', desc: 'Selective under-construction developments with transparent milestones.' },
  { label: 'Resale & Rentals', filter: 'segment=residential&transactionType=rent', desc: 'Ready residences for immediate purchase or executive lease.' },
];

export default function ResidentialPage() {
  const [liveItems, setLiveItems] = useState([]);

  useEffect(() => {
    let active = true;
    fetchPublicProperties({ segment: 'residential', limit: 24 })
      .then(({ properties }) => {
        if (active && properties.length > 0) setLiveItems(properties);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const usingSample = liveItems.length === 0;
  const residentialProperties = usingSample
    ? SAMPLE_PROPERTIES.filter((p) => p.segment === 'residential')
    : liveItems;

  return (
    <>
      <SEOHead
        title="Residential Properties in Gandhinagar & Ahmedabad"
        description="Explore apartments, luxury villas, independent houses, residential plots, and new residential developments across Gandhinagar and Ahmedabad."
        canonicalPath="/residential"
        structuredData={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Residential Properties', path: '/residential' },
        ])}
      />

      <section className="bg-navy-900 py-20 text-ivory-50">
        <div className="container-luxury">
          <p className="eyebrow-dark">Private Living · Ahmedabad</p>
          <h1 className="mt-3 max-w-2xl font-display text-h1 font-medium">
            Residential Properties
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-50/80">
            Thoughtfully vetted residences—from quiet gated plots to architectural villas and
            full-floor apartments across Ahmedabad.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory-50">
        <div className="container-luxury space-y-16">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RESIDENTIAL_COLLECTIONS.map((col) => (
              <Link
                key={col.label}
                to={`/properties?${col.filter}`}
                className="rounded-sm border border-ivory-200 bg-white p-6 transition-colors hover:border-gold-500"
              >
                <h2 className="font-display text-h4 font-medium text-navy-900">{col.label}</h2>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-600">{col.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
                  Browse Category <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div>
            <div className="mb-6 flex items-end justify-between">
              <h2 className="font-display text-h2 font-medium text-navy-900">
                Residential Showcase
              </h2>
              <Link
                to="/properties?segment=residential"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 hover:text-navy-900"
              >
                View All Residential
              </Link>
            </div>
            {usingSample && <SampleDataNotice className="mb-6" />}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {residentialProperties.map((prop) => (
                <PropertyCard key={prop._id} property={prop} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
