import { Link } from 'react-router-dom';
import { Building2, Inbox, CalendarClock, Clock } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import SampleDataNotice from '@/components/common/SampleDataNotice';
import Badge from '@/components/ui/Badge';
import { SAMPLE_PROPERTIES, SAMPLE_ENQUIRIES, SAMPLE_SITE_VISITS } from '@/data/sampleProperties';
import { formatDate } from '@/utils/formatDate';

export default function ConsoleOverviewPage() {
  const totalProperties = SAMPLE_PROPERTIES.length;
  const activeListings = SAMPLE_PROPERTIES.filter((p) => p.listingStatus === 'published').length;
  const pendingListings = SAMPLE_PROPERTIES.filter((p) => p.listingStatus !== 'published').length;
  const newLeads = SAMPLE_ENQUIRIES.filter((e) => e.status === 'new').length;

  const metrics = [
    { label: 'Total Properties', value: totalProperties, icon: Building2 },
    { label: 'Active Listings', value: activeListings, icon: Building2 },
    { label: 'Pending / Draft', value: pendingListings, icon: Clock },
    { label: 'Total Enquiries', value: SAMPLE_ENQUIRIES.length, icon: Inbox },
    { label: 'New Leads', value: newLeads, icon: Inbox },
    { label: 'Scheduled Visits', value: SAMPLE_SITE_VISITS.length, icon: CalendarClock },
  ];

  return (
    <>
      <SEOHead title="Console Overview" noIndex canonicalPath="/console" />
      <div className="space-y-8">
        <div>
          <p className="eyebrow-light">Brokerage Operations</p>
          <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
            Advisory Overview
          </h1>
        </div>

        <SampleDataNotice />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="rounded-sm border border-ivory-200 bg-white p-5 space-y-2"
              >
                <Icon className="h-4 w-4 text-gold-700" strokeWidth={1.6} />
                <p className="font-display text-3xl font-semibold text-navy-900">{m.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal-600">
                  {m.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Recent Leads */}
          <div className="rounded-sm border border-ivory-200 bg-white p-6">
            <div className="mb-4 flex items-center justify-between border-b border-ivory-200 pb-3">
              <h2 className="font-display text-h4 font-medium text-navy-900">Recent Enquiries</h2>
              <Link
                to="/console/leads"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-700 hover:text-navy-900"
              >
                Open Pipeline
              </Link>
            </div>
            <div className="divide-y divide-ivory-100">
              {SAMPLE_ENQUIRIES.map((lead) => (
                <div key={lead._id} className="py-3.5 flex items-start justify-between gap-4">
                  <div>
                    <Link
                      to={`/console/leads/${lead._id}`}
                      className="text-sm font-semibold text-navy-900 hover:text-gold-700"
                    >
                      {lead.name}
                    </Link>
                    <p className="text-xs text-charcoal-600">{lead.propertyTitle}</p>
                    <p className="mt-1 text-[11px] text-charcoal-400">
                      {formatDate(lead.createdAt)} · {lead.referenceCode}
                    </p>
                  </div>
                  <Badge variant="navy">{lead.status.replace('_', ' ')}</Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="rounded-sm border border-ivory-200 bg-white p-6">
            <div className="mb-4 border-b border-ivory-200 pb-3">
              <h2 className="font-display text-h4 font-medium text-navy-900">
                Recent Activity Timeline
              </h2>
            </div>
            <ol className="space-y-4 text-sm">
              <li className="border-l-2 border-gold-500 pl-4">
                <p className="font-medium text-navy-900">Site visit confirmed — Bodakdev Residence</p>
                <p className="text-xs text-charcoal-500">Scheduled for 20 Dec 2026 (Afternoon)</p>
              </li>
              <li className="border-l-2 border-ivory-300 pl-4">
                <p className="font-medium text-navy-900">New commercial lease enquiry received</p>
                <p className="text-xs text-charcoal-500">SG Highway Office Floor · Ref MG-SAMPLE-2026-002</p>
              </li>
              <li className="border-l-2 border-ivory-300 pl-4">
                <p className="font-medium text-navy-900">Phase 1 Sample Portfolio Loaded</p>
                <p className="text-xs text-charcoal-500">8 illustrative Ahmedabad listings prepared</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </>
  );
}
