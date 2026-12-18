import Select from '@/components/ui/Select';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { AHMEDABAD_LOCALITIES } from '@/data/sampleLocalities';

export default function FilterSidebar({ filters, onChange, onClear }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-ivory-200 pb-3">
        <h2 className="font-display text-h5 font-semibold text-navy-900">Refine Search</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-700 hover:text-navy-900"
        >
          Reset
        </button>
      </div>

      <Select
        label="Category"
        value={filters.segment}
        onChange={(e) => onChange({ segment: e.target.value })}
        placeholder="All Segments"
        options={[
          { value: 'residential', label: 'Residential' },
          { value: 'commercial', label: 'Commercial' },
        ]}
      />

      <Select
        label="Transaction"
        value={filters.transactionType}
        onChange={(e) => onChange({ transactionType: e.target.value })}
        placeholder="Buy, Rent or Lease"
        options={[
          { value: 'buy', label: 'Buy' },
          { value: 'rent', label: 'Rent' },
          { value: 'lease', label: 'Commercial Lease' },
        ]}
      />

      <Select
        label="Locality"
        value={filters.locality}
        onChange={(e) => onChange({ locality: e.target.value })}
        placeholder="All Localities"
        options={AHMEDABAD_LOCALITIES.map((l) => ({ value: l.name, label: l.name }))}
      />

      <Select
        label="Property Type"
        value={filters.propertyType}
        onChange={(e) => onChange({ propertyType: e.target.value })}
        placeholder="All Property Types"
        options={[
          { value: 'apartment', label: 'Apartments & Flats' },
          { value: 'villa', label: 'Villas' },
          { value: 'independent_house', label: 'Independent Houses' },
          { value: 'residential_plot', label: 'Residential Plots' },
          { value: 'new_project', label: 'New Developments' },
          { value: 'office', label: 'Commercial Offices' },
          { value: 'showroom', label: 'Showrooms & Shops' },
          { value: 'commercial_plot', label: 'Commercial Plots' },
        ]}
      />

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <Input
          label="Min Budget (₹)"
          type="number"
          min="0"
          placeholder="Min ₹"
          value={filters.minPrice}
          onChange={(e) => onChange({ minPrice: e.target.value })}
        />
        <Input
          label="Max Budget (₹)"
          type="number"
          min="0"
          placeholder="Max ₹"
          value={filters.maxPrice}
          onChange={(e) => onChange({ maxPrice: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Bedrooms"
          value={filters.bedrooms}
          onChange={(e) => onChange({ bedrooms: e.target.value })}
          placeholder="Any"
          options={[
            { value: '2', label: '2+ BHK' },
            { value: '3', label: '3+ BHK' },
            { value: '4', label: '4+ BHK' },
            { value: '5', label: '5+ BHK' },
          ]}
        />
        <Select
          label="Bathrooms"
          value={filters.bathrooms}
          onChange={(e) => onChange({ bathrooms: e.target.value })}
          placeholder="Any"
          options={[
            { value: '2', label: '2+' },
            { value: '3', label: '3+' },
            { value: '4', label: '4+' },
          ]}
        />
      </div>

      <Input
        label="Min Carpet Area (sq. ft.)"
        type="number"
        min="0"
        placeholder="e.g. 1500"
        value={filters.minArea}
        onChange={(e) => onChange({ minArea: e.target.value })}
      />

      <Select
        label="Furnishing"
        value={filters.furnishing}
        onChange={(e) => onChange({ furnishing: e.target.value })}
        placeholder="Any Furnishing"
        options={[
          { value: 'unfurnished', label: 'Unfurnished' },
          { value: 'semi_furnished', label: 'Semi-Furnished' },
          { value: 'fully_furnished', label: 'Fully Furnished' },
        ]}
      />

      <Select
        label="Possession Status"
        value={filters.possessionStatus}
        onChange={(e) => onChange({ possessionStatus: e.target.value })}
        placeholder="Any Status"
        options={[
          { value: 'ready_to_move', label: 'Ready to Move' },
          { value: 'under_construction', label: 'Under Construction' },
          { value: 'resale', label: 'Resale' },
        ]}
      />

      <Select
        label="Availability"
        value={filters.availabilityStatus}
        onChange={(e) => onChange({ availabilityStatus: e.target.value })}
        placeholder="All Availability"
        options={[
          { value: 'available', label: 'Available' },
          { value: 'under_offer', label: 'Under Offer' },
        ]}
      />

      <Button variant="secondary" size="sm" onClick={onClear} className="w-full">
        Clear All Filters
      </Button>
    </div>
  );
}
