import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Edit3, Eye, Archive, PlusCircle } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  fetchAdminProperties,
  updatePropertyStatus,
  archiveProperty,
} from '@/services/propertyService';
import { formatIndianPrice } from '@/utils/formatCurrency';
import { resolveMediaUrl } from '@/utils/resolveMediaUrl';
import { useToast } from '@/context/ToastContext';

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addToast } = useToast();

  const loadList = async () => {
    setLoading(true);
    setError('');
    try {
      const { properties: items } = await fetchAdminProperties();
      setProperties(items);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch properties.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadList();
  }, []);

  const handleTogglePublish = async (prop) => {
    const nextStatus = prop.listingStatus === 'published' ? 'draft' : 'published';
    try {
      const updated = await updatePropertyStatus(prop._id, { listingStatus: nextStatus });
      setProperties((prev) => prev.map((p) => (p._id === prop._id ? updated : p)));
      addToast({ title: `Listing marked ${nextStatus}`, variant: 'success' });
    } catch (err) {
      addToast({
        title: 'Status update failed',
        description: err.response?.data?.message || 'Please try again.',
        variant: 'error',
      });
    }
  };

  const handleArchive = async (prop) => {
    try {
      await archiveProperty(prop._id);
      setProperties((prev) => prev.filter((p) => p._id !== prop._id));
      addToast({ title: 'Listing archived', description: prop.title });
    } catch (err) {
      addToast({
        title: 'Archive failed',
        description: err.response?.data?.message || 'Please try again.',
        variant: 'error',
      });
    }
  };

  return (
    <>
      <SEOHead title="Admin Properties" noIndex canonicalPath="/admin/properties" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow-light">Live MongoDB Portfolio</p>
            <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
              Manage Properties
            </h1>
          </div>
          <Link to="/admin/properties/new">
            <Button variant="primary" size="sm">
              <PlusCircle className="h-4 w-4" />
              Add Property
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        ) : error ? (
          <ErrorState description={error} onRetry={loadList} />
        ) : properties.length === 0 ? (
          <EmptyState
            title="No live properties added yet"
            description="Add your first residential or commercial property with pricing and images (via link or JPG upload)."
            actionLabel="Add First Property"
            onAction={() => navigate('/admin/properties/new')}
          />
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="space-y-3 md:hidden">
              {properties.map((item) => {
                const thumbUrl = resolveMediaUrl(
                  item.coverImage?.url || item.images?.[0]?.url || ''
                );
                return (
                  <article
                    key={item._id}
                    className="rounded-sm border border-ivory-200 bg-white p-4 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      {thumbUrl ? (
                        <img
                          src={thumbUrl}
                          alt={item.title}
                          className="h-16 w-20 shrink-0 rounded-sm object-cover border border-ivory-200"
                        />
                      ) : (
                        <div className="h-16 w-20 shrink-0 rounded-sm bg-ivory-100 border border-ivory-200" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-navy-900 line-clamp-2">{item.title}</p>
                        <p className="mt-0.5 text-xs text-charcoal-600">{item.locality}</p>
                        <p className="mt-1 font-display text-lg font-semibold text-navy-900">
                          {item.transactionType === 'rent' || item.transactionType === 'lease'
                            ? formatIndianPrice(item.rent, { compact: false, suffix: '/mo' })
                            : formatIndianPrice(item.price)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ivory-100 pt-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => handleTogglePublish(item)}>
                          <Badge variant={item.listingStatus === 'published' ? 'navy' : 'ivory'}>
                            {item.listingStatus}
                          </Badge>
                        </button>
                        <span className="text-xs text-charcoal-500">
                          {item.images?.length || 0} photo(s)
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.listingStatus === 'published' && (
                          <Link
                            to={`/properties/${item.slug}`}
                            aria-label="View live listing"
                            className="rounded-sm border border-ivory-200 p-2 text-charcoal-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        )}
                        <Link
                          to={`/admin/properties/${item._id}/edit`}
                          aria-label="Edit property"
                          className="rounded-sm border border-ivory-200 p-2 text-charcoal-700"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleArchive(item)}
                          aria-label="Archive property"
                          className="rounded-sm border border-ivory-200 p-2 text-charcoal-700"
                        >
                          <Archive className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-sm border border-ivory-200 bg-white">
              <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
                <tr>
                  <th className="px-5 py-3.5">Property</th>
                  <th className="px-5 py-3.5">Locality</th>
                  <th className="px-5 py-3.5">Price / Rent</th>
                  <th className="px-5 py-3.5">Images</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {properties.map((item) => {
                  const thumbUrl = resolveMediaUrl(
                    item.coverImage?.url || item.images?.[0]?.url || ''
                  );
                  return (
                    <tr key={item._id} className="hover:bg-ivory-50/50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {thumbUrl ? (
                            <img
                              src={thumbUrl}
                              alt={item.title}
                              className="h-12 w-16 rounded-sm object-cover border border-ivory-200"
                            />
                          ) : (
                            <div className="h-12 w-16 rounded-sm bg-ivory-100 border border-ivory-200" />
                          )}
                          <div>
                            <p className="font-medium text-navy-900">{item.title}</p>
                            <p className="text-xs uppercase tracking-[0.1em] text-charcoal-500">
                              {item.segment} · {item.transactionType}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-charcoal-700">{item.locality}</td>
                      <td className="px-5 py-4 font-medium text-navy-900">
                        {item.transactionType === 'rent' || item.transactionType === 'lease'
                          ? formatIndianPrice(item.rent, { compact: false, suffix: '/mo' })
                          : formatIndianPrice(item.price)}
                      </td>
                      <td className="px-5 py-4 text-xs text-charcoal-600">
                        {item.images?.length || 0} photo(s)
                      </td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(item)}
                          title="Click to toggle Published / Draft"
                        >
                          <Badge variant={item.listingStatus === 'published' ? 'navy' : 'ivory'}>
                            {item.listingStatus}
                          </Badge>
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {item.listingStatus === 'published' && (
                            <Link
                              to={`/properties/${item.slug}`}
                              aria-label="View live listing"
                              className="rounded-sm p-1.5 text-charcoal-600 hover:bg-ivory-100 hover:text-navy-900"
                            >
                              <Eye className="h-4 w-4" />
                            </Link>
                          )}
                          <Link
                            to={`/admin/properties/${item._id}/edit`}
                            aria-label="Edit property"
                            className="rounded-sm p-1.5 text-charcoal-600 hover:bg-ivory-100 hover:text-navy-900"
                          >
                            <Edit3 className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleArchive(item)}
                            aria-label="Archive property"
                            className="rounded-sm p-1.5 text-charcoal-600 hover:bg-ivory-100 hover:text-navy-900"
                          >
                            <Archive className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </>
        )}
      </div>
    </>
  );
}
