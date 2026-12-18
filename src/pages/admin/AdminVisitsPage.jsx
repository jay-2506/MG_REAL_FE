import { useEffect, useState } from 'react';
import { Phone, Mail } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Select from '@/components/ui/Select';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  fetchAdminSiteVisits,
  updateAdminSiteVisitStatus,
} from '@/services/siteVisitService';
import { formatDate } from '@/utils/formatDate';
import { formatIndianPhone } from '@/utils/formatPhone';
import { useToast } from '@/context/ToastContext';

const VISIT_OPTIONS = [
  { value: 'requested', label: 'Requested' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'rescheduled', label: 'Rescheduled' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function AdminVisitsPage() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToast } = useToast();

  const loadVisits = async () => {
    setLoading(true);
    setError('');
    try {
      const list = await fetchAdminSiteVisits();
      setVisits(list);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load site visits.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVisits();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const updated = await updateAdminSiteVisitStatus(id, { status });
      setVisits((prev) => prev.map((v) => (v._id === id ? updated : v)));
      addToast({ title: 'Site Visit Updated', description: `Status set to ${status}` });
    } catch (err) {
      addToast({
        title: 'Update Failed',
        description: err.response?.data?.message || 'Please try again.',
        variant: 'error',
      });
    }
  };

  return (
    <>
      <SEOHead title="Admin Site Visits" noIndex canonicalPath="/admin/visits" />
      <div className="space-y-6">
        <div>
          <p className="eyebrow-light">Viewing Coordination</p>
          <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
            Site Visit Requests
          </h1>
        </div>

        {loading ? (
          <Skeleton className="h-44 w-full" />
        ) : error ? (
          <ErrorState description={error} onRetry={loadVisits} />
        ) : visits.length === 0 ? (
          <EmptyState
            title="No site visits scheduled yet"
            description="Visitor site visit requests from property detail pages will appear here."
          />
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="space-y-3 md:hidden">
              {visits.map((v) => (
                <article
                  key={v._id}
                  className="rounded-sm border border-ivory-200 bg-white p-4 space-y-3"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-700">
                      {v.referenceCode}
                    </p>
                    <h2 className="mt-0.5 font-display text-h5 font-semibold text-navy-900">
                      {v.visitorName}
                    </h2>
                    <p className="text-xs text-charcoal-700">{v.propertyId?.title || 'Property'}</p>
                    <p className="mt-1 text-xs text-charcoal-600">
                      {formatDate(v.preferredDate)} ·{' '}
                      <span className="capitalize">{v.preferredSlot}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <a
                      href={`tel:${v.visitorPhone}`}
                      className="inline-flex items-center gap-1 rounded-sm border border-ivory-200 px-3 py-2 text-navy-900"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold-700" />
                      {formatIndianPhone(v.visitorPhone)}
                    </a>
                    <a
                      href={`mailto:${v.visitorEmail}`}
                      className="inline-flex items-center gap-1 rounded-sm border border-ivory-200 px-3 py-2 text-navy-900"
                    >
                      <Mail className="h-3.5 w-3.5 text-gold-700" />
                      Email
                    </a>
                  </div>

                  <Select
                    label="Status"
                    value={v.status}
                    onChange={(e) => handleStatusChange(v._id, e.target.value)}
                    options={VISIT_OPTIONS}
                  />
                </article>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-sm border border-ivory-200 bg-white">
              <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
                <tr>
                  <th className="px-5 py-3.5">Visitor</th>
                  <th className="px-5 py-3.5">Property</th>
                  <th className="px-5 py-3.5">Date &amp; Slot</th>
                  <th className="px-5 py-3.5">Connect</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {visits.map((v) => (
                  <tr key={v._id}>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-navy-900">{v.visitorName}</p>
                      <p className="text-xs text-charcoal-500">{v.referenceCode}</p>
                    </td>
                    <td className="px-5 py-4 text-charcoal-700">
                      {v.propertyId?.title || 'Property'}
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-700">
                      {formatDate(v.preferredDate)} ·{' '}
                      <span className="capitalize">{v.preferredSlot}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2 text-xs">
                        <a
                          href={`tel:${v.visitorPhone}`}
                          className="inline-flex items-center gap-1 rounded-sm border border-ivory-200 px-2.5 py-1 text-navy-900 hover:border-navy-900"
                        >
                          <Phone className="h-3 w-3 text-gold-700" />
                          {formatIndianPhone(v.visitorPhone)}
                        </a>
                        <a
                          href={`mailto:${v.visitorEmail}`}
                          className="inline-flex items-center gap-1 rounded-sm border border-ivory-200 px-2.5 py-1 text-navy-900 hover:border-navy-900"
                        >
                          <Mail className="h-3 w-3 text-gold-700" />
                          Email
                        </a>
                      </div>
                    </td>
                    <td className="px-5 py-4 w-44">
                      <Select
                        aria-label={`Visit status for ${v.visitorName}`}
                        value={v.status}
                        onChange={(e) => handleStatusChange(v._id, e.target.value)}
                        options={VISIT_OPTIONS}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        )}
      </div>
    </>
  );
}
