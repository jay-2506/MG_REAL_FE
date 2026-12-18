import { X } from 'lucide-react';
import { formatIndianPrice } from '@/utils/formatCurrency';

const LABEL_MAP = {
  segment: 'Category',
  transactionType: 'Transaction',
  locality: 'Locality',
  propertyType: 'Type',
  minPrice: 'Min Budget',
  maxPrice: 'Max Budget',
  bedrooms: 'Bedrooms',
  bathrooms: 'Bathrooms',
  minArea: 'Min Area',
  furnishing: 'Furnishing',
  possessionStatus: 'Possession',
  availabilityStatus: 'Availability',
  q: 'Search',
};

export default function ActiveFilterChips({ filters, onRemove, onClearAll }) {
  const entries = Object.entries(filters).filter(
    ([key, val]) =>
      val !== '' &&
      val !== null &&
      val !== undefined &&
      key !== 'sort' &&
      key !== 'page'
  );

  if (entries.length === 0) return null;

  const formatChipValue = (key, val) => {
    if (key === 'minPrice' || key === 'maxPrice') return formatIndianPrice(val);
    if (key === 'minArea') return `${val} sq. ft.+`;
    if (key === 'bedrooms') return `${val}+ BHK`;
    return String(val).replace(/_/g, ' ');
  };

  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      {entries.map(([key, val]) => (
        <button
          key={key}
          type="button"
          onClick={() => onRemove({ [key]: '' })}
          className="inline-flex items-center gap-1.5 rounded-sm border border-navy-900/20 bg-white px-3 py-1 text-xs text-navy-900 transition-colors hover:border-navy-900"
        >
          <span className="font-semibold text-gold-700">{LABEL_MAP[key] || key}:</span>
          <span className="capitalize">{formatChipValue(key, val)}</span>
          <X className="h-3 w-3 text-charcoal-500" aria-hidden="true" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="px-2 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-700 underline hover:text-navy-900"
      >
        Clear all
      </button>
    </div>
  );
}
