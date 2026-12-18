import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import SampleDataNotice from '@/components/common/SampleDataNotice';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Button from '@/components/ui/Button';
import Drawer from '@/components/ui/Drawer';
import Select from '@/components/ui/Select';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import PropertyCard from '@/components/property/PropertyCard';
import FilterSidebar from '@/components/property/FilterSidebar';
import ActiveFilterChips from '@/components/property/ActiveFilterChips';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { matchesLocality } from '@/data/sampleLocalities';
import { buildBreadcrumbSchema } from '@/utils/seoSchemas';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import { fetchPublicProperties } from '@/services/propertyService';

const PAGE_SIZE = 6;

export default function PropertiesPage() {
  const { filters, updateFilters, clearFilters } = useUrlFilters();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [liveItems, setLiveItems] = useState([]);
  const [hasLiveCatalog, setHasLiveCatalog] = useState(false);

  useEffect(() => {
    let active = true;
    fetchPublicProperties({ limit: 100 })
      .then(({ properties }) => {
        if (active && properties.length > 0) {
          setLiveItems(properties);
          setHasLiveCatalog(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const sourceList = hasLiveCatalog ? liveItems : SAMPLE_PROPERTIES;

  const filtered = useMemo(() => {
    let list = [...sourceList];

    if (filters.segment) {
      list = list.filter((p) => p.segment === filters.segment);
    }
    if (filters.transactionType) {
      list = list.filter((p) => p.transactionType === filters.transactionType);
    }
    if (filters.locality) {
      list = list.filter((p) => matchesLocality(p.locality, filters.locality));
    }
    if (filters.propertyType) {
      list = list.filter((p) => p.propertyType === filters.propertyType);
    }
    if (filters.minPrice) {
      const min = Number(filters.minPrice);
      list = list.filter((p) => (p.price || p.rent || 0) >= min);
    }
    if (filters.maxPrice) {
      const max = Number(filters.maxPrice);
      list = list.filter((p) => (p.price || p.rent || 0) <= max);
    }
    if (filters.bedrooms) {
      list = list.filter((p) => (p.bedrooms || 0) >= Number(filters.bedrooms));
    }
    if (filters.bathrooms) {
      list = list.filter((p) => (p.bathrooms || 0) >= Number(filters.bathrooms));
    }
    if (filters.minArea) {
      list = list.filter((p) => (p.carpetArea || 0) >= Number(filters.minArea));
    }
    if (filters.furnishing) {
      list = list.filter((p) => p.furnishing === filters.furnishing);
    }
    if (filters.possessionStatus) {
      list = list.filter((p) => p.possessionStatus === filters.possessionStatus);
    }
    if (filters.availabilityStatus) {
      list = list.filter((p) => p.availabilityStatus === filters.availabilityStatus);
    }

    switch (filters.sort) {
      case 'price_asc':
        list.sort((a, b) => (a.price || a.rent || 0) - (b.price || b.rent || 0));
        break;
      case 'price_desc':
        list.sort((a, b) => (b.price || b.rent || 0) - (a.price || a.rent || 0));
        break;
      case 'area_desc':
        list.sort((a, b) => (b.carpetArea || 0) - (a.carpetArea || 0));
        break;
      default:
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  }, [filters, sourceList]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(filters.page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <>
      <SEOHead
        title="Properties in Gandhinagar & Ahmedabad"
        description="Browse curated residential and commercial properties across Gandhinagar, Bodakdev, SG Highway, Prahlad Nagar, Satellite, Thaltej, and GIFT City."
        canonicalPath="/properties"
        structuredData={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Properties', path: '/properties' },
        ])}
      />

      <div className="bg-ivory-50 py-10 sm:py-14">
        <div className="container-luxury">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Properties' }]} />

          <div className="mt-6 flex flex-col justify-between gap-4 border-b border-ivory-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-light">Gandhinagar &amp; Ahmedabad Portfolio</p>
              <h1 className="mt-2 font-display text-h1 font-medium text-navy-900">
                Curated Properties
              </h1>
            </div>
            <p className="text-sm text-charcoal-600">
              Showing <strong className="text-navy-900">{filtered.length}</strong>{' '}
              {filtered.length === 1 ? 'listing' : 'listings'}
            </p>
          </div>

          {!hasLiveCatalog && <SampleDataNotice className="mt-6" />}

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Desktop Sticky Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 rounded-sm border border-ivory-200 bg-white p-6">
                <FilterSidebar
                  filters={filters}
                  onChange={updateFilters}
                  onClear={clearFilters}
                />
              </div>
            </aside>

            {/* Results Column */}
            <div className="lg:col-span-9">
              {/* Controls Row */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-ivory-200 bg-white p-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </Button>

                <div className="flex flex-1 sm:flex-none items-center justify-end gap-3 sm:ml-auto">
                  <div className="w-full min-w-[140px] sm:w-48">
                    <Select
                      aria-label="Sort properties"
                      value={filters.sort}
                      onChange={(e) => updateFilters({ sort: e.target.value })}
                      options={[
                        { value: 'newest', label: 'Newest First' },
                        { value: 'price_asc', label: 'Price: Low to High' },
                        { value: 'price_desc', label: 'Price: High to Low' },
                        { value: 'area_desc', label: 'Area: Largest First' },
                      ]}
                    />
                  </div>
                  <div className="hidden sm:flex items-center rounded-sm border border-ivory-200 p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      className={`rounded-sm p-2 ${
                        viewMode === 'grid'
                          ? 'bg-navy-900 text-ivory-50'
                          : 'text-charcoal-600 hover:text-navy-900'
                      }`}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      className={`rounded-sm p-2 ${
                        viewMode === 'list'
                          ? 'bg-navy-900 text-ivory-50'
                          : 'text-charcoal-600 hover:text-navy-900'
                      }`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <ActiveFilterChips
                filters={filters}
                onRemove={updateFilters}
                onClearAll={clearFilters}
              />

              {paginated.length === 0 ? (
                <div className="space-y-10">
                  <div>
                    <EmptyState
                      title={
                        filters.locality
                          ? `No published listings in ${filters.locality} yet`
                          : 'No properties match your criteria'
                      }
                      description={
                        filters.locality
                          ? `We currently have curated inventory in other Gandhinagar and Ahmedabad localities, or our advisory team can source private options in ${filters.locality}.`
                          : 'Try broadening your locality, budget, or configuration preferences, or speak directly with an advisor.'
                      }
                      actionLabel={filters.locality ? 'View All Properties' : 'Reset All Filters'}
                      onAction={clearFilters}
                    />
                    <div className="mt-4 flex justify-center">
                      <Link
                        to={
                          filters.locality
                            ? `/contact?locality=${encodeURIComponent(filters.locality)}`
                            : '/contact'
                        }
                      >
                        <Button variant="primary">
                          {filters.locality
                            ? `Enquire for ${filters.locality}`
                            : 'Contact Advisory Team'}
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {hasLiveCatalog && sourceList.length > 0 && (
                    <section className="border-t border-ivory-200 pt-8">
                      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                          <p className="eyebrow-light">Active Portfolio</p>
                          <h2 className="mt-1 font-display text-h3 font-medium text-navy-900">
                            Available Properties in Other Localities
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={clearFilters}
                          className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 hover:text-navy-900"
                        >
                          Show All ({sourceList.length})
                        </button>
                      </div>
                      <div
                        className={
                          viewMode === 'grid'
                            ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
                            : 'flex flex-col gap-6'
                        }
                      >
                        {sourceList.slice(0, 4).map((property) => (
                          <PropertyCard key={property._id} property={property} layout={viewMode} />
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
                      : 'flex flex-col gap-6'
                  }
                >
                  {paginated.map((property) => (
                    <PropertyCard key={property._id} property={property} layout={viewMode} />
                  ))}
                </div>
              )}

              <Pagination
                page={safePage}
                totalPages={totalPages}
                onPageChange={(p) => updateFilters({ page: p }, { resetPage: false })}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Up Filter Drawer */}
      <Drawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        title="Filter Properties"
        position="bottom"
      >
        <FilterSidebar filters={filters} onChange={updateFilters} onClear={clearFilters} />
        <Button
          variant="primary"
          className="mt-6 w-full"
          onClick={() => setMobileFilterOpen(false)}
        >
          Apply Filters ({filtered.length} Results)
        </Button>
      </Drawer>
    </>
  );
}
