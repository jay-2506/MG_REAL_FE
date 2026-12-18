import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { SAMPLE_ENQUIRIES } from '@/data/sampleProperties';
import { formatDate } from '@/utils/formatDate';
import { useToast } from '@/context/ToastContext';

export default function ConsoleLeadDetailPage() {
  const { id } = useParams();
  const { addToast } = useToast();
  const initialLead = SAMPLE_ENQUIRIES.find((e) => e._id === id) || SAMPLE_ENQUIRIES[0];

  const [status, setStatus] = useState(initialLead.status);
  const [assignedBroker, setAssignedBroker] = useState(initialLead.assignedBrokerName);
  const [followUpDate, setFollowUpDate] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState(initialLead.notes || []);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setNotes((prev) => [
      {
        id: `note-${Date.now()}`,
        author: 'Advisory Console',
        text: noteInput.trim(),
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setNoteInput('');
    addToast({ title: 'Internal Note Recorded', variant: 'success' });
  };

  return (
    <>
      <SEOHead title={`Lead ${initialLead.referenceCode}`} noIndex />
      <div className="max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Link
              to="/console/leads"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 hover:text-navy-900"
            >
              &larr; Back to Pipeline
            </Link>
            <h1 className="mt-2 font-display text-h2 font-medium text-navy-900">
              {initialLead.name}
            </h1>
            <p className="text-xs text-charcoal-600">
              {initialLead.referenceCode} · {initialLead.propertyTitle}
            </p>
          </div>
          <Badge variant="navy">{status.replace('_', ' ')}</Badge>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-3 text-sm">
            <h2 className="font-display text-h4 font-medium text-navy-900">Client Contact</h2>
            <p>
              <strong>Email:</strong> {initialLead.email}
            </p>
            <p>
              <strong>Phone:</strong> {initialLead.phone}
            </p>
            <p>
              <strong>Message:</strong> {initialLead.message}
            </p>
          </div>

          <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-h4 font-medium text-navy-900">Assignment &amp; Follow-Up</h2>
            <Select
              label="Pipeline Stage"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                addToast({ title: 'Stage Updated' });
              }}
              options={[
                { value: 'new', label: 'New' },
                { value: 'contacted', label: 'Contacted' },
                { value: 'site_visit', label: 'Site Visit' },
                { value: 'negotiation', label: 'Negotiation' },
                { value: 'closed', label: 'Closed' },
                { value: 'lost', label: 'Lost' },
              ]}
            />
            <Select
              label="Assign Broker"
              value={assignedBroker}
              onChange={(e) => {
                setAssignedBroker(e.target.value);
                addToast({ title: 'Lead Assigned' });
              }}
              options={[
                { value: 'Unassigned', label: 'Unassigned' },
                { value: 'Advisory Desk (Sample)', label: 'Advisory Desk (Sample)' },
                { value: 'Residential Specialist (Sample)', label: 'Residential Specialist (Sample)' },
                { value: 'Commercial Specialist (Sample)', label: 'Commercial Specialist (Sample)' },
              ]}
            />
            <Input
              label="Next Follow-up Date"
              type="date"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
            />
          </div>
        </div>

        {/* Internal Notes & Activity History */}
        <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-5">
          <h2 className="font-display text-h4 font-medium text-navy-900">
            Internal Notes &amp; Activity History
          </h2>
          <form onSubmit={handleAddNote} className="space-y-3">
            <Textarea
              label="Add Internal CRM Note"
              rows={3}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Log call summary, client preferences, or negotiation update..."
            />
            <Button type="submit" variant="primary" size="sm">
              Save Note
            </Button>
          </form>

          <div className="divide-y divide-ivory-100 border-t border-ivory-200 pt-4">
            {notes.length === 0 ? (
              <p className="text-xs text-charcoal-500">No internal notes recorded yet.</p>
            ) : (
              notes.map((n) => (
                <div key={n.id} className="py-3 text-sm">
                  <p className="text-charcoal-800">{n.text}</p>
                  <p className="mt-1 text-xs text-charcoal-500">
                    {n.author} · {formatDate(n.createdAt)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
