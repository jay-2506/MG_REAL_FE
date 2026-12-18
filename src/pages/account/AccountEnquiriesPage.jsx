import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { fetchMyEnquiries } from '@/services/enquiryService';
import { formatDate } from '@/utils/formatDate';

export default function AccountEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    fetchMyEnquiries()
      .then((list) => {
        if (active) setEnquiries(list);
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
      <SEOHead title="My Enquiries" noIndex canonicalPath="/account/enquiries" />
      <div className="space-y-6">
        <div className="rounded-sm border border-ivory-200 bg-white p-6">
          <h2 className="font-display text-h3 font-medium text-navy-900">My Enquiries</h2>
          <p className="mt-1 text-sm text-charcoal-600">
            Track advisor callbacks and enquiry progress.
          </p>
        </div>

        {loading ? (
          <Skeleton className="h-40 w-full" />
        ) : enquiries.length === 0 ? (
          <EmptyState
            title="No enquiries submitted yet"
            description="When you contact an advisor on a property or via the Contact page, your enquiries will appear here."
            actionLabel="Browse Properties"
            onAction={() => navigate('/properties')}
          />
        ) : (
          <div className="space-y-4">
            {enquiries.map((enq) => (
              <article
                key={enq._id}
                className="rounded-sm border border-ivory-200 bg-white p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
                    {enq.referenceCode}
                  </span>
                  <Badge variant="navy">{enq.status.replace('_', ' ')}</Badge>
                </div>
                <h3 className="font-display text-h4 font-medium text-navy-900">
                  {enq.propertyId?.title || 'General Advisory Consultation'}
                </h3>
                <p className="text-sm text-charcoal-700">{enq.message}</p>
                <div className="flex flex-wrap gap-6 border-t border-ivory-100 pt-3 text-xs text-charcoal-500">
                  <span>Submitted: {formatDate(enq.createdAt)}</span>
                  <span className="capitalize">Type: {enq.enquiryType?.replace('_', ' ')}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
