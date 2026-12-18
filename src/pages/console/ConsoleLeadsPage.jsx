import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';
import Select from '@/components/ui/Select';
import { SAMPLE_ENQUIRIES } from '@/data/sampleProperties';
import { formatDate } from '@/utils/formatDate';
import { useToast } from '@/context/ToastContext';

const PIPELINE_STAGES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'site_visit', label: 'Site Visit' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed', label: 'Closed' },
  { value: 'lost', label: 'Lost' },
];

export default function ConsoleLeadsPage() {
  const [leads, setLeads] = useState(SAMPLE_ENQUIRIES);
  const { addToast } = useToast();

  const updateStage = (id, status) => {
    setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, status } : l)));
    addToast({ title: 'Pipeline Stage Updated', description: `Moved to ${status.replace('_', ' ')}` });
  };

  return (
    <>
      <SEOHead title="Lead Pipeline (CRM)" noIndex canonicalPath="/console/leads" />
      <div className="space-y-6">
        <div>
          <p className="eyebrow-light">Client Relationship Management</p>
          <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
            Enquiries &amp; Lead Pipeline
          </h1>
        </div>

        <div className="overflow-x-auto rounded-sm border border-ivory-200 bg-white">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
              <tr>
                <th className="px-5 py-3.5">Reference &amp; Client</th>
                <th className="px-5 py-3.5">Property</th>
                <th className="px-5 py-3.5">Assigned Advisor</th>
                <th className="px-5 py-3.5">Stage</th>
                <th className="px-5 py-3.5">Received</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {leads.map((lead) => (
                <tr key={lead._id} className="hover:bg-ivory-50/50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-navy-900">{lead.name}</p>
                    <p className="text-xs text-charcoal-500">{lead.referenceCode}</p>
                  </td>
                  <td className="px-5 py-4 text-charcoal-700">{lead.propertyTitle}</td>
                  <td className="px-5 py-4">
                    <Badge variant="ivory">{lead.assignedBrokerName}</Badge>
                  </td>
                  <td className="px-5 py-4 w-44">
                    <Select
                      aria-label={`Pipeline stage for ${lead.name}`}
                      value={lead.status}
                      onChange={(e) => updateStage(lead._id, e.target.value)}
                      options={PIPELINE_STAGES}
                    />
                  </td>
                  <td className="px-5 py-4 text-xs text-charcoal-600">
                    {formatDate(lead.createdAt)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/console/leads/${lead._id}`}
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-700 hover:text-navy-900"
                    >
                      Open CRM
                    </Link>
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
