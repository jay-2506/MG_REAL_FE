import { useState } from 'react';
import SEOHead from '@/components/common/SEOHead';
import Select from '@/components/ui/Select';
import { SAMPLE_SITE_VISITS } from '@/data/sampleProperties';
import { formatDate } from '@/utils/formatDate';
import { useToast } from '@/context/ToastContext';

export default function ConsoleVisitsPage() {
  const [visits, setVisits] = useState(SAMPLE_SITE_VISITS);
  const { addToast } = useToast();

  const updateStatus = (id, status) => {
    setVisits((prev) => prev.map((v) => (v._id === id ? { ...v, status } : v)));
    addToast({ title: 'Site Visit Updated', description: `Status set to ${status}` });
  };

  return (
    <>
      <SEOHead title="Site Visit Queue" noIndex canonicalPath="/console/visits" />
      <div className="space-y-6">
        <div>
          <p className="eyebrow-light">Viewing Coordination</p>
          <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
            Scheduled Site Visits
          </h1>
        </div>

        <div className="overflow-x-auto rounded-sm border border-ivory-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
              <tr>
                <th className="px-5 py-3.5">Visitor</th>
                <th className="px-5 py-3.5">Property</th>
                <th className="px-5 py-3.5">Date &amp; Slot</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {visits.map((v) => (
                <tr key={v._id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-navy-900">{v.visitorName}</p>
                    <p className="text-xs text-charcoal-500">{v.visitorPhone}</p>
                  </td>
                  <td className="px-5 py-4 text-charcoal-700">{v.propertyTitle}</td>
                  <td className="px-5 py-4 text-xs text-charcoal-700">
                    {formatDate(v.preferredDate)} · <span className="capitalize">{v.preferredSlot}</span>
                  </td>
                  <td className="px-5 py-4 w-44">
                    <Select
                      aria-label={`Visit status for ${v.visitorName}`}
                      value={v.status}
                      onChange={(e) => updateStatus(v._id, e.target.value)}
                      options={[
                        { value: 'requested', label: 'Requested' },
                        { value: 'confirmed', label: 'Confirmed' },
                        { value: 'rescheduled', label: 'Rescheduled' },
                        { value: 'completed', label: 'Completed' },
                        { value: 'cancelled', label: 'Cancelled' },
                      ]}
                    />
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
