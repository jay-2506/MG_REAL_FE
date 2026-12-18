import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Button from '@/components/ui/Button';
import { AHMEDABAD_LOCALITIES } from '@/data/sampleLocalities';

const TRANSACTION_TABS = [
  { key: 'buy', label: 'Buy' },
  { key: 'rent', label: 'Rent' },
  { key: 'lease', label: 'Lease' },
];

const BUDGET_OPTIONS = [
  { value: '', label: 'Any Budget' },
  { value: '10000000', label: 'Up to ₹ 1 Crore' },
  { value: '25000000', label: 'Up to ₹ 2.5 Crore' },
  { value: '50000000', label: 'Up to ₹ 5 Crore' },
  { value: '100000000', label: 'Up to ₹ 10 Crore' },
];

export default function SignatureSearchBar() {
  const navigate = useNavigate();
  const [transactionType, setTransactionType] = useState('buy');
  const [segment, setSegment] = useState('');
  const [locality, setLocality] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (transactionType) params.set('transactionType', transactionType);
    if (segment) params.set('segment', segment);
    if (locality) params.set('locality', locality);
    if (propertyType) params.set('propertyType', propertyType);
    if (maxPrice) params.set('maxPrice', maxPrice);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className="rounded-sm border border-ivory-200 bg-white p-5 sm:p-6 shadow-elevated">
      {/* Transaction Tabs */}
      <div className="mb-5 flex items-center gap-6 border-b border-ivory-200">
        {TRANSACTION_TABS.map((tab) => {
          const active = transactionType === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setTransactionType(tab.key)}
              className={`relative pb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                active ? 'text-navy-900' : 'text-charcoal-500 hover:text-navy-900'
              }`}
            >
              {tab.label}
              {active && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-gold-500" />}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-2">
          <label
            htmlFor="search-segment"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900"
          >
            Category
          </label>
          <select
            id="search-segment"
            value={segment}
            onChange={(e) => setSegment(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-ivory-200 bg-ivory-50 px-3 py-2.5 text-base sm:text-sm text-charcoal-800 focus:border-navy-900 focus:outline-none"
          >
            <option value="">All Spaces</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="search-locality"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900"
          >
            Locality
          </label>
          <select
            id="search-locality"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-ivory-200 bg-ivory-50 px-3 py-2.5 text-base sm:text-sm text-charcoal-800 focus:border-navy-900 focus:outline-none"
          >
            <option value="">All Ahmedabad Localities</option>
            {AHMEDABAD_LOCALITIES.map((loc) => (
              <option key={loc.id} value={loc.name}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="search-type"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900"
          >
            Property Type
          </label>
          <select
            id="search-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-ivory-200 bg-ivory-50 px-3 py-2.5 text-base sm:text-sm text-charcoal-800 focus:border-navy-900 focus:outline-none"
          >
            <option value="">Any Type</option>
            <option value="apartment">Apartments &amp; Flats</option>
            <option value="villa">Villas &amp; Houses</option>
            <option value="residential_plot">Residential Plots</option>
            <option value="office">Commercial Offices</option>
            <option value="showroom">Shops &amp; Showrooms</option>
            <option value="new_project">New Developments</option>
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="search-budget"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900"
          >
            Budget
          </label>
          <select
            id="search-budget"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-ivory-200 bg-ivory-50 px-3 py-2.5 text-base sm:text-sm text-charcoal-800 focus:border-navy-900 focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <Button type="submit" variant="primary" className="w-full">
            <Search className="h-4 w-4" aria-hidden="true" />
            Explore
          </Button>
        </div>
      </form>
    </div>
  );
}
