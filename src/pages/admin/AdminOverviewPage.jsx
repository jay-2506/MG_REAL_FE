import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Clock, Inbox, CalendarClock, PlusCircle } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ErrorState from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import { fetchAdminDashboard } from '@/services/adminService';
import { formatDate } from '@/utils/formatDate';

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchAdminDashboard();
      setData(res);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load admin overview.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <ErrorState title="Could not load Admin Overview" description={error} onRetry={loadDashboard} />;
  }

  const m = data?.metrics || {};
  const cards = [
    { label: 'Total Properties', value: m.totalProperties ?? 0, icon: Building2 },
    { label: 'Published Live', value: m.activeListings ?? 0, icon: Building2 },
    { label: 'Drafts', value: m.draftListings ?? 0, icon: Clock },
    { label: 'Total Enquiries', value: m.totalEnquiries ?? 0, icon: Inbox },
    { label: 'New Leads', value: m.newLeads ?? 0, icon: Inbox },
    { label: 'Scheduled Visits', value: m.scheduledVisits ?? 0, icon: CalendarClock },
  ];

  return (
    <>
      <SEOHead title="Admin Overview" noIndex canonicalPath="/admin" />
      <div className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow-light">Single-Admin Workspace</p>
            <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
              Portfolio &amp; Operations Overview
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/admin/enquiries">
              <Button variant="secondary" size="sm">
                <Inbox className="h-4 w-4" />
                View Enquiries ({m.totalEnquiries ?? 0})
              </Button>
            </Link>
            <Link to="/admin/properties/new">
              <Button variant="primary" size="sm">
                <PlusCircle className="h-4 w-4" />
                Add New Property
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="rounded-sm border border-ivory-200 bg-white p-5 space-y-2">
                <Icon className="h-4 w-4 text-gold-700" strokeWidth={1.6} />
                <p className="font-display text-3xl font-semibold text-navy-900">{card.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal-600">
                  {card.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-sm border border-ivory-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between border-b border-ivory-200 pb-3">
            <h2 className="font-display text-h4 font-medium text-navy-900">Recent Audit Activity</h2>
            <Link
              to="/admin/properties"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-700 hover:text-navy-900"
            >
              Manage Properties &rarr;
            </Link>
          </div>
          {!data?.recentLogs?.length ? (
            <p className="text-sm text-charcoal-600">No administrative actions recorded yet.</p>
          ) : (
            <div className="divide-y divide-ivory-100">
              {data.recentLogs.map((log) => (
                <div key={log._id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Badge variant="navy">{log.action}</Badge>
                    <span className="text-charcoal-700">
                      {log.metadata?.title || log.targetModel || 'System'}
                    </span>
                  </div>
                  <span className="text-xs text-charcoal-500">{formatDate(log.createdAt)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
