import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import SampleDataNotice from '@/components/common/SampleDataNotice';
import PropertyCard from '@/components/property/PropertyCard';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { formatIndianPrice } from '@/utils/formatCurrency';
import { buildBreadcrumbSchema } from '@/utils/seoSchemas';
import { fetchPublicProperties } from '@/services/propertyService';

const COMMERCIAL_COLLECTIONS = [
  { label: 'Commercial Offices', filter: 'propertyType=office', desc: 'Grade-A corporate floorplates on SG Highway, Prahlad Nagar & GIFT City.' },
  { label: 'Retail Shops', filter: 'propertyType=shop', desc: 'High-footfall ground-floor retail bays in prime neighbourhood precincts.' },
  { label: 'Showrooms', filter: 'propertyType=showroom', desc: 'Wide-frontage flagship showrooms for luxury brands and studios.' },
  { label: 'Commercial Plots', filter: 'propertyType=commercial_plot', desc: 'Development-ready commercial land parcels along arterial corridors.' },
  { label: 'Office Spaces for Rent', filter: 'segment=commercial&transactionType=lease', desc: 'Plug-and-play or bare-shell corporate leases with transparent terms.' },
  { label: 'Commercial Properties for Sale', filter: 'segment=commercial&transactionType=buy', desc: 'Self-use and investment commercial assets across Ahmedabad.' },
];

export default function CommercialPage() {
  const [liveItems, setLiveItems] = useState([]);

  useEffect(() => {
    let active = true;
    fetchPublicProperties({ segment: 'commercial', limit: 24 })
      .then(({ properties }) => {
        if (active && properties.length > 0) setLiveItems(properties);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const usingSample = liveItems.length === 0;
  const commercialProperties = usingSample
    ? SAMPLE_PROPERTIES.filter((p) => p.segment === 'commercial')
    : liveItems;

  return (
    <>
      <SEOHead
        title="Commercial Properties & Corporate Leasing | Gandhinagar & Ahmedabad"
        description="Commercial offices, retail shops, showrooms, and commercial plots for lease and sale across Gandhinagar, SG Highway, Satellite, and GIFT City."
        canonicalPath="/commercial"
        structuredData={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Commercial Properties', path: '/commercial' },
        ])}
      />

      <section className="bg-navy-900 py-20 text-ivory-50">
        <div className="container-luxury">
          <p className="eyebrow-dark">Enterprise &amp; Retail · Ahmedabad</p>
          <h1 className="mt-3 max-w-2xl font-display text-h1 font-medium">
            Commercial Properties
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-50/80">
            Clear frontage, parking, floorplate, permitted usage, lock-in, and maintenance data for
            confident commercial acquisitions and corporate leases.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory-50">
        <div className="container-luxury space-y-16">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMMERCIAL_COLLECTIONS.map((col) => (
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
            <h2 className="mb-4 font-display text-h2 font-medium text-navy-900">
              Commercial Technical Schedule
            </h2>
            {usingSample && <SampleDataNotice className="mb-6" />}

            {/* Mobile Technical Schedule Cards */}
            <div className="mb-8 space-y-3 md:hidden">
              {commercialProperties.map((item) => (
                <div
                  key={item._id}
                  className="rounded-sm border border-ivory-200 bg-white p-4 space-y-2 text-xs"
                >
                  <Link
                    to={`/properties/${item.slug}`}
                    className="block font-display text-lg font-medium text-navy-900"
                  >
                    {item.title}
                  </Link>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-charcoal-700">
                    <span>
                      <strong>Frontage:</strong> {item.commercialDetails?.frontageFt || '—'} ft.
                    </span>
                    <span>
                      <strong>Parking:</strong> {item.commercialDetails?.parkingSlots || 0} bays
                    </span>
                    <span className="col-span-2">
                      <strong>Usage:</strong> {item.commercialDetails?.permittedUse || '—'}
                    </span>
                    <span className="col-span-2">
                      <strong>Lease:</strong> {item.commercialDetails?.leaseTerms || '—'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block mb-10 overflow-x-auto rounded-sm border border-ivory-200 bg-white">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
                  <tr>
                    <th className="px-5 py-3.5">Property</th>
                    <th className="px-5 py-3.5">Frontage</th>
                    <th className="px-5 py-3.5">Parking</th>
                    <th className="px-5 py-3.5">Permitted Usage</th>
                    <th className="px-5 py-3.5">Lease / Lock-in</th>
                    <th className="px-5 py-3.5">Maintenance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200 text-charcoal-700">
                  {commercialProperties.map((item) => (
                    <tr key={item._id} className="hover:bg-ivory-50/50">
                      <td className="px-5 py-4 font-medium text-navy-900">
                        <Link to={`/properties/${item.slug}`} className="hover:text-gold-700">
                          {item.title}
                        </Link>
                      </td>
                      <td className="px-5 py-4">{item.commercialDetails?.frontageFt || '—'} ft.</td>
                      <td className="px-5 py-4">{item.commercialDetails?.parkingSlots || 0} bays</td>
                      <td className="px-5 py-4">{item.commercialDetails?.permittedUse || '—'}</td>
                      <td className="px-5 py-4">
                        {item.commercialDetails?.leaseTerms || '—'}
                        {item.commercialDetails?.lockInMonths
                          ? ` (${item.commercialDetails.lockInMonths} mo lock-in)`
                          : ''}
                      </td>
                      <td className="px-5 py-4">
                        {item.maintenance ? `${formatIndianPrice(item.maintenance, { compact: false })}/mo` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {commercialProperties.map((prop) => (
                <PropertyCard key={prop._id} property={prop} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
