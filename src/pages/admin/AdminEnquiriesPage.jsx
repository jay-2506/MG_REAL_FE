import { useCallback, useEffect, useState } from 'react';
import { Mail, Phone, MessageSquare, StickyNote, Search } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Modal from '@/components/ui/Modal';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  fetchAdminEnquiries,
  fetchAdminEnquiryDetail,
  updateAdminEnquiryStatus,
  addAdminLeadNote,
  replyToAdminLead,
} from '@/services/enquiryService';
import { formatDate } from '@/utils/formatDate';
import { formatIndianPhone, buildWhatsAppUrl } from '@/utils/formatPhone';
import { useToast } from '@/context/ToastContext';

const PIPELINE_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'site_visit', label: 'Site Visit' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed', label: 'Closed' },
  { value: 'lost', label: 'Lost' },
];

export default function AdminEnquiriesPage() {
  const { addToast } = useToast();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Connect (Email) Modal State
  const [replyTarget, setReplyTarget] = useState(null);
  const [replySubject, setReplySubject] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  // Notes & Activity Modal State
  const [detailTarget, setDetailTarget] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { enquiries: list } = await fetchAdminEnquiries({
        status: statusFilter,
        search: searchQuery,
      });
      setEnquiries(list);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load enquiries.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const handleStatusChange = async (id, nextStatus) => {
    try {
      const updated = await updateAdminEnquiryStatus(id, { status: nextStatus });
      setEnquiries((prev) => prev.map((e) => (e._id === id ? updated : e)));
      addToast({ title: 'Status Updated', description: `Marked as ${nextStatus.replace('_', ' ')}` });
    } catch (err) {
      addToast({
        title: 'Status Update Failed',
        description: err.response?.data?.message || 'Try again.',
        variant: 'error',
      });
    }
  };

  const openReplyModal = (enq) => {
    const propTitle = enq.propertyId?.title || 'your property enquiry';
    setReplyTarget(enq);
    setReplySubject(`Regarding ${propTitle} — MG REALTY`);
    setReplyMessage(
      `Thank you for reaching out regarding ${propTitle}. I would be pleased to share detailed floor plans, pricing context, and arrange a private viewing at your convenience.\n\nPlease let me know a suitable time for a brief call.`
    );
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyTarget) return;
    setSendingReply(true);
    try {
      const res = await replyToAdminLead(replyTarget._id, {
        subject: replySubject,
        message: replyMessage,
        markContacted: true,
      });
      const updated = res.data?.enquiry;
      if (updated) {
        setEnquiries((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      }
      addToast({
        title: 'Outreach Recorded',
        description: res.message,
        variant: 'success',
      });
      setReplyTarget(null);
    } catch (err) {
      addToast({
        title: 'Outreach Failed',
        description: err.response?.data?.message || 'Check subject and message.',
        variant: 'error',
      });
    } finally {
      setSendingReply(false);
    }
  };

  const openDetailModal = async (enq) => {
    setDetailTarget(enq);
    setLoadingDetail(true);
    setNoteText('');
    try {
      const data = await fetchAdminEnquiryDetail(enq._id);
      setActivities(data.activities || []);
    } catch {
      setActivities([]);
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!detailTarget || !noteText.trim()) return;
    setSavingNote(true);
    try {
      const activity = await addAdminLeadNote(detailTarget._id, { note: noteText.trim() });
      setActivities((prev) => [activity, ...prev]);
      setNoteText('');
      addToast({ title: 'Note Saved', variant: 'success' });
    } catch (err) {
      addToast({
        title: 'Could Not Save Note',
        description: err.response?.data?.message || 'Please enter a valid note.',
        variant: 'error',
      });
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <>
      <SEOHead title="Admin Enquiries & Client Connect" noIndex canonicalPath="/admin/enquiries" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow-light">Lead Management</p>
            <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
              All Client Enquiries
            </h1>
            <p className="mt-1 text-xs text-charcoal-600">
              Review all enquiries and connect directly via Email, Telephone, or WhatsApp.
            </p>
          </div>
          <Badge variant="navy">{enquiries.length} Enquiry Record(s)</Badge>
        </div>

        {/* Search & Status Filter */}
        <div className="grid grid-cols-1 gap-4 rounded-sm border border-ivory-200 bg-white p-4 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-6">
            <Input
              label="Search Client or Reference"
              placeholder="Name, email, phone, or MG-ENQ-..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="sm:col-span-4">
            <Select
              label="Pipeline Stage"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              placeholder="All Stages"
              options={PIPELINE_OPTIONS}
            />
          </div>
          <div className="sm:col-span-2">
            <Button variant="secondary" className="w-full" onClick={loadEnquiries}>
              <Search className="h-3.5 w-3.5" />
              Refresh
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        ) : error ? (
          <ErrorState description={error} onRetry={loadEnquiries} />
        ) : enquiries.length === 0 ? (
          <EmptyState
            title="No enquiries match the current filter"
            description="Client enquiries submitted from property detail pages or the Contact page will appear here."
          />
        ) : (
          <div className="space-y-4">
            {enquiries.map((enq) => {
              const waUrl = buildWhatsAppUrl(
                enq.phone,
                `Hello ${enq.name}, this is MG REALTY following up on your enquiry (${enq.referenceCode})${
                  enq.propertyId?.title ? ` regarding ${enq.propertyId.title}` : ''
                }.`
              );

              return (
                <article
                  key={enq._id}
                  className="rounded-sm border border-ivory-200 bg-white p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
                          {enq.referenceCode}
                        </span>
                        <Badge variant="ivory">
                          {enq.enquiryType?.replace('_', ' ') || 'Enquiry'}
                        </Badge>
                        <span className="text-xs text-charcoal-500">
                          {formatDate(enq.createdAt)}
                        </span>
                      </div>

                      <h2 className="font-display text-h4 font-semibold text-navy-900">
                        {enq.name}
                      </h2>

                      <p className="text-xs text-charcoal-600">
                        <strong>Email:</strong> {enq.email} · <strong>Mobile:</strong>{' '}
                        {formatIndianPhone(enq.phone)}
                      </p>

                      {enq.propertyId?.title && (
                        <p className="text-xs font-medium text-navy-900">
                          Property: {enq.propertyId.title} ({enq.propertyId.locality})
                        </p>
                      )}
                    </div>

                    <div className="w-full sm:w-48 shrink-0">
                      <Select
                        label="Stage"
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                        options={PIPELINE_OPTIONS}
                      />
                    </div>
                  </div>

                  <p className="rounded-sm border border-ivory-100 bg-ivory-50/70 p-3.5 text-sm leading-relaxed text-charcoal-800">
                    {enq.message}
                  </p>

                  {/* Connect Actions Row */}
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-ivory-200 pt-4">
                    <Button variant="primary" size="sm" onClick={() => openReplyModal(enq)}>
                      <Mail className="h-3.5 w-3.5" />
                      Connect via Email
                    </Button>

                    <a
                      href={`tel:${enq.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-navy-900/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy-900 hover:border-navy-900 hover:bg-ivory-50"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold-700" />
                      Call
                    </a>

                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm border border-navy-900/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy-900 hover:border-navy-900 hover:bg-ivory-50"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-gold-700" />
                        WhatsApp
                      </a>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openDetailModal(enq)}
                      className="ml-auto"
                    >
                      <StickyNote className="h-3.5 w-3.5" />
                      Notes &amp; Timeline
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Email Connect Modal */}
      <Modal
        isOpen={Boolean(replyTarget)}
        onClose={() => setReplyTarget(null)}
        title={`Connect with ${replyTarget?.name || 'Client'}`}
        subtitle={replyTarget ? `${replyTarget.email} · ${replyTarget.referenceCode}` : ''}
      >
        <form onSubmit={handleSendReply} className="space-y-4">
          <Input
            label="Subject"
            required
            value={replySubject}
            onChange={(e) => setReplySubject(e.target.value)}
          />
          <Textarea
            label="Message to Client"
            required
            rows={6}
            value={replyMessage}
            onChange={(e) => setReplyMessage(e.target.value)}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setReplyTarget(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" isLoading={sendingReply}>
              Send &amp; Mark Contacted
            </Button>
          </div>
        </form>
      </Modal>

      {/* Notes & Activity History Modal */}
      <Modal
        isOpen={Boolean(detailTarget)}
        onClose={() => setDetailTarget(null)}
        title={`Activity Timeline · ${detailTarget?.referenceCode || ''}`}
        subtitle={detailTarget?.name}
      >
        <div className="space-y-5">
          <form onSubmit={handleAddNote} className="space-y-3">
            <Textarea
              label="Add Internal Note"
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Record call outcome, budget feedback, or next step..."
            />
            <Button type="submit" variant="primary" size="sm" isLoading={savingNote}>
              Save Note
            </Button>
          </form>

          <div className="border-t border-ivory-200 pt-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900">
              History
            </h3>
            {loadingDetail ? (
              <Skeleton className="h-24 w-full" />
            ) : activities.length === 0 ? (
              <p className="text-xs text-charcoal-500">No activity entries yet.</p>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {activities.map((act) => (
                  <div
                    key={act._id}
                    className="rounded-sm border border-ivory-200 bg-ivory-50 p-3 text-xs space-y-1"
                  >
                    <p className="text-charcoal-800">{act.note}</p>
                    <p className="text-[11px] text-charcoal-500">
                      {act.actorId?.fullName || 'Admin'} · {formatDate(act.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
