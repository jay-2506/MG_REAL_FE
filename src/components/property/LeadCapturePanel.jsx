import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PhoneCall, Calendar, MessageSquare, Shield } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Checkbox from '@/components/ui/Checkbox';
import Modal from '@/components/ui/Modal';
import { enquirySchema, siteVisitSchema } from '@/validators/enquirySchemas';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/context/AuthContext';
import { buildWhatsAppUrl } from '@/utils/formatPhone';
import { submitEnquiry } from '@/services/enquiryService';
import { submitSiteVisit } from '@/services/siteVisitService';
import { MG_OFFICE } from '@/data/brandOffice';

export default function LeadCapturePanel({ property }) {
  const [mode, setMode] = useState('enquiry'); // 'enquiry' | 'visit'
  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { user } = useAuth();

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || MG_OFFICE.whatsappNumber;
  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello MG REALTY, I would like to enquire regarding: ${property.title} (${property.locality}).`
  );

  const enquiryForm = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      enquiryType: 'contact_advisor',
      message: `I would like more information on "${property.title}" in ${property.locality}.`,
      consentAccepted: false,
      website: '',
    },
  });

  const visitForm = useForm({
    resolver: zodResolver(siteVisitSchema),
    defaultValues: {
      visitorName: user?.fullName || '',
      visitorEmail: user?.email || '',
      visitorPhone: user?.phone || '',
      preferredSlot: 'afternoon',
      consentAccepted: false,
      website: '',
    },
  });

  const onEnquirySubmit = async (data) => {
    if (data.website) return; // Honeypot
    try {
      const created = await submitEnquiry({
        propertyId: property.isSampleData ? null : property._id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        enquiryType: data.enquiryType,
        message: data.message,
        consentAccepted: data.consentAccepted,
        sourcePage: window.location.pathname,
        website: data.website,
      });
      addToast({
        title: 'Advisory Request Received',
        description: 'An MG REALTY advisor will contact you shortly.',
        variant: 'success',
      });
      setMobileModalOpen(false);
      navigate('/confirmation', {
        state: {
          type: data.enquiryType === 'callback' ? 'Callback Request' : 'Property Enquiry',
          propertyTitle: property.title,
          reference: created?.referenceCode || `MG-REQ-${Date.now().toString().slice(-6)}`,
        },
      });
    } catch (err) {
      addToast({
        title: 'Submission Failed',
        description: err.response?.data?.message || 'Unable to submit enquiry. Please try again.',
        variant: 'error',
      });
    }
  };

  const onVisitSubmit = async (data) => {
    if (data.website) return;
    if (property.isSampleData) {
      addToast({
        title: 'Sample Listing Preview',
        description: 'Publish a live property from /admin to persist site visits against it.',
        variant: 'info',
      });
      return;
    }
    try {
      const created = await submitSiteVisit({
        propertyId: property._id,
        visitorName: data.visitorName,
        visitorEmail: data.visitorEmail,
        visitorPhone: data.visitorPhone,
        preferredDate: data.preferredDate,
        preferredSlot: data.preferredSlot,
        consentAccepted: data.consentAccepted,
        website: data.website,
      });
      addToast({
        title: 'Site Visit Requested',
        description: `Requested for ${data.preferredDate} (${data.preferredSlot}).`,
        variant: 'success',
      });
      setMobileModalOpen(false);
      navigate('/confirmation', {
        state: {
          type: 'Private Site Visit Request',
          propertyTitle: property.title,
          reference: created?.referenceCode || `MG-VST-${Date.now().toString().slice(-6)}`,
        },
      });
    } catch (err) {
      addToast({
        title: 'Site Visit Request Failed',
        description: err.response?.data?.message || 'Unable to schedule site visit.',
        variant: 'error',
      });
    }
  };

  const PanelContent = (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2 rounded-sm bg-ivory-50 p-1 border border-ivory-200">
        <button
          type="button"
          onClick={() => setMode('enquiry')}
          className={`rounded-sm py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
            mode === 'enquiry' ? 'bg-navy-900 text-ivory-50' : 'text-charcoal-700 hover:text-navy-900'
          }`}
        >
          Advisory Enquiry
        </button>
        <button
          type="button"
          onClick={() => setMode('visit')}
          className={`rounded-sm py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
            mode === 'visit' ? 'bg-navy-900 text-ivory-50' : 'text-charcoal-700 hover:text-navy-900'
          }`}
        >
          Schedule Visit
        </button>
      </div>

      {mode === 'enquiry' ? (
        <form onSubmit={enquiryForm.handleSubmit(onEnquirySubmit)} className="space-y-4" noValidate>
          <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...enquiryForm.register('website')} />
          <Select
            label="Request Type"
            options={[
              { value: 'contact_advisor', label: 'Contact Property Advisor' },
              { value: 'callback', label: 'Request a Callback' },
            ]}
            {...enquiryForm.register('enquiryType')}
          />
          <Input
            label="Full Name"
            required
            placeholder="Your name"
            error={enquiryForm.formState.errors.name?.message}
            {...enquiryForm.register('name')}
          />
          <Input
            label="Email Address"
            type="email"
            required
            placeholder="name@example.com"
            error={enquiryForm.formState.errors.email?.message}
            {...enquiryForm.register('email')}
          />
          <Input
            label="Mobile Number (+91)"
            type="tel"
            required
            placeholder="+91 98765 43210"
            error={enquiryForm.formState.errors.phone?.message}
            {...enquiryForm.register('phone')}
          />
          <Textarea
            label="Advisory Note"
            rows={3}
            error={enquiryForm.formState.errors.message?.message}
            {...enquiryForm.register('message')}
          />
          <Checkbox
            label="I consent to MG REALTY contacting me regarding this enquiry in accordance with the Privacy Policy."
            error={enquiryForm.formState.errors.consentAccepted?.message}
            {...enquiryForm.register('consentAccepted')}
          />
          <Button type="submit" variant="primary" className="w-full">
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            Submit Enquiry
          </Button>
        </form>
      ) : (
        <form onSubmit={visitForm.handleSubmit(onVisitSubmit)} className="space-y-4" noValidate>
          <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...visitForm.register('website')} />
          <Input
            label="Visitor Name"
            required
            placeholder="Your full name"
            error={visitForm.formState.errors.visitorName?.message}
            {...visitForm.register('visitorName')}
          />
          <Input
            label="Email Address"
            type="email"
            required
            placeholder="name@example.com"
            error={visitForm.formState.errors.visitorEmail?.message}
            {...visitForm.register('visitorEmail')}
          />
          <Input
            label="Mobile Number (+91)"
            type="tel"
            required
            placeholder="+91 98765 43210"
            error={visitForm.formState.errors.visitorPhone?.message}
            {...visitForm.register('visitorPhone')}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Preferred Date"
              type="date"
              required
              min={new Date().toISOString().split('T')[0]}
              error={visitForm.formState.errors.preferredDate?.message}
              {...visitForm.register('preferredDate')}
            />
            <Select
              label="Time Slot"
              options={[
                { value: 'morning', label: 'Morning (10–1)' },
                { value: 'afternoon', label: 'Afternoon (2–5)' },
                { value: 'evening', label: 'Evening (5–7)' },
              ]}
              {...visitForm.register('preferredSlot')}
            />
          </div>
          <Checkbox
            label="I consent to MG REALTY coordinating this private property viewing."
            error={visitForm.formState.errors.consentAccepted?.message}
            {...visitForm.register('consentAccepted')}
          />
          <Button type="submit" variant="primary" className="w-full">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Request Site Visit
          </Button>
        </form>
      )}

      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-sm border border-navy-900/30 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 transition-colors hover:border-navy-900 hover:bg-ivory-50"
        >
          <MessageSquare className="h-4 w-4 text-gold-700" aria-hidden="true" />
          WhatsApp Advisory
        </a>
      )}

      <p className="flex items-start gap-2 border-t border-ivory-200 pt-3 text-[11px] leading-relaxed text-charcoal-600">
        <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700" aria-hidden="true" />
        <span>
          Discreet advisory: Owner contact details remain confidential. All communications are
          handled exclusively by MG REALTY.
        </span>
      </p>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Panel */}
      <div className="hidden lg:block sticky top-28 rounded-sm border border-ivory-200 bg-white p-6 shadow-card">
        <p className="eyebrow-light">Private Advisory Desk</p>
        <h2 className="mt-1 mb-5 font-display text-h4 font-semibold text-navy-900">
          Speak With an Advisor
        </h2>
        {PanelContent}
      </div>

      {/* Mobile Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-ivory-200 bg-white px-4 py-3 shadow-elevated lg:hidden">
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => {
            setMode('visit');
            setMobileModalOpen(true);
          }}
        >
          <Calendar className="h-3.5 w-3.5" />
          Site Visit
        </Button>
        <Button
          variant="primary"
          size="sm"
          className="flex-1"
          onClick={() => {
            setMode('enquiry');
            setMobileModalOpen(true);
          }}
        >
          <PhoneCall className="h-3.5 w-3.5" />
          Contact Advisor
        </Button>
      </div>

      <Modal
        isOpen={mobileModalOpen}
        onClose={() => setMobileModalOpen(false)}
        title="MG REALTY Advisory Desk"
        subtitle={property.title}
      >
        {PanelContent}
      </Modal>
    </>
  );
}
