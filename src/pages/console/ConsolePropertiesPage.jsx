import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Archive, Eye } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { formatIndianPrice } from '@/utils/formatCurrency';
import { useToast } from '@/context/ToastContext';

export default function ConsolePropertiesPage() {
  const [items, setItems] = useState(SAMPLE_PROPERTIES);
  const { addToast } = useToast();

  const handleToggleStatus = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              listingStatus: item.listingStatus === 'published' ? 'archived' : 'published',
            }
          : item
      )
    );
    addToast({ title: 'Listing Status Updated (Preview)' });
  };

  return (
    <>
      <SEOHead title="Manage Properties" noIndex canonicalPath="/console/properties" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow-light">Portfolio Inventory</p>
            <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
              Property Listings
            </h1>
          </div>
          <Link to="/console/properties/new">
            <Button variant="primary" size="sm">
              + Create Listing
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto rounded-sm border border-ivory-200 bg-white">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
              <tr>
                <th className="px-5 py-3.5">Property</th>
                <th className="px-5 py-3.5">Locality</th>
                <th className="px-5 py-3.5">Price / Rent</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Verification</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {items.map((item) => (
                <tr key={item._id} className="hover:bg-ivory-50/50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-navy-900">{item.title}</p>
                    <p className="text-xs uppercase tracking-[0.1em] text-charcoal-500">
                      {item.segment} · {item.transactionType}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-charcoal-700">{item.locality}</td>
                  <td className="px-5 py-4 font-medium text-navy-900">
                    {item.price
                      ? formatIndianPrice(item.price)
                      : formatIndianPrice(item.rent, { compact: false, suffix: '/mo' })}
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={item.listingStatus === 'published' ? 'navy' : 'ivory'}>
                      {item.listingStatus}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={item.verificationStatus === 'verified' ? 'gold-outline' : 'sample'}>
                      {item.verificationStatus}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/properties/${item.slug}`}
                        aria-label="Preview property"
                        className="rounded-sm p-1.5 text-charcoal-600 hover:bg-ivory-100 hover:text-navy-900"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/console/properties/${item._id}/edit`}
                        aria-label="Edit property"
                        className="rounded-sm p-1.5 text-charcoal-600 hover:bg-ivory-100 hover:text-navy-900"
                      >
                        <Edit3 className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(item._id)}
                        aria-label="Toggle archive status"
                        className="rounded-sm p-1.5 text-charcoal-600 hover:bg-ivory-100 hover:text-navy-900"
                      >
                        <Archive className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
