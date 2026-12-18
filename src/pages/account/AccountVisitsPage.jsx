import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { fetchSiteVisits } from '@/services/siteVisitService';
import { formatDate } from '@/utils/formatDate';

export default function AccountVisitsPage() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    fetchSiteVisits()
      .then((list) => {
        if (active) setVisits(list);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SEOHead title="Site Visits" noIndex canonicalPath="/account/visits" />
      <div className="space-y-6">
        <div className="rounded-sm border border-ivory-200 bg-white p-6">
          <h2 className="font-display text-h3 font-medium text-navy-900">
            Scheduled Site Visits
          </h2>
          <p className="mt-1 text-sm text-charcoal-600">
            View confirmed appointments and preferred viewing windows.
          </p>
        </div>

        {loading ? (
          <Skeleton className="h-40 w-full" />
        ) : visits.length === 0 ? (
          <EmptyState
            title="No site visits scheduled"
            description="Request a private viewing on any property detail page."
            actionLabel="Browse Properties"
            onAction={() => navigate('/properties')}
          />
        ) : (
          <div className="space-y-4">
            {visits.map((visit) => (
              <article
                key={visit._id}
                className="rounded-sm border border-ivory-200 bg-white p-6 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
                    {visit.propertyId?.locality || visit.referenceCode}
                  </span>
                  <Badge variant="gold-outline">{visit.status}</Badge>
                </div>
                <h3 className="font-display text-h4 font-medium text-navy-900">
                  {visit.propertyId?.title || 'Property Viewing'}
                </h3>
                <p className="text-sm text-charcoal-700">
                  Scheduled: <strong>{formatDate(visit.preferredDate)}</strong> ·{' '}
                  <span className="capitalize">{visit.preferredSlot}</span> slot
                </p>
                {visit.notes && <p className="text-xs text-charcoal-600">{visit.notes}</p>}
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
