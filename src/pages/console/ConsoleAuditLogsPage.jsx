import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';

const SAMPLE_LOGS = [
  {
    id: 'log-1',
    action: 'PREVIEW_SESSION_INITIALIZED',
    actor: 'Phase 1 UI Preview',
    target: 'Console',
    timestamp: '17 Dec 2026',
  },
];

export default function ConsoleAuditLogsPage() {
  return (
    <>
      <SEOHead title="Audit Logs" noIndex canonicalPath="/console/audit-logs" />
      <div className="space-y-6">
        <div>
          <p className="eyebrow-light">Security &amp; Compliance</p>
          <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
            Administrative Audit Trail
          </h1>
          <p className="mt-1 text-xs text-charcoal-600">
            Immutable records of role changes, listing approvals, and DPDP data requests.
          </p>
        </div>

        <div className="overflow-x-auto rounded-sm border border-ivory-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
              <tr>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Actor</th>
                <th className="px-5 py-3.5">Target</th>
                <th className="px-5 py-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {SAMPLE_LOGS.map((log) => (
                <tr key={log.id}>
                  <td className="px-5 py-4">
                    <Badge variant="navy">{log.action}</Badge>
                  </td>
                  <td className="px-5 py-4 text-charcoal-700">{log.actor}</td>
                  <td className="px-5 py-4 text-charcoal-700">{log.target}</td>
                  <td className="px-5 py-4 text-xs text-charcoal-500">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
