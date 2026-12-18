import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Phone, Mail, Clock, MapPin, MessageSquare } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Checkbox from '@/components/ui/Checkbox';
import Button from '@/components/ui/Button';
import PropertyMap from '@/components/property/PropertyMap';
import { enquirySchema } from '@/validators/enquirySchemas';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/context/AuthContext';
import { formatIndianPhone, buildWhatsAppUrl } from '@/utils/formatPhone';
import { submitEnquiry } from '@/services/enquiryService';
import { MG_OFFICE } from '@/data/brandOffice';
import { buildBreadcrumbSchema, buildRealEstateAgentSchema } from '@/utils/seoSchemas';

export default function ContactPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { user } = useAuth();

  const businessPhone = import.meta.env.VITE_BUSINESS_PHONE || MG_OFFICE.phone;
  const businessEmail = import.meta.env.VITE_BUSINESS_EMAIL || MG_OFFICE.email;
  const officeAddress = import.meta.env.VITE_OFFICE_ADDRESS || MG_OFFICE.fullAddress;
  const whatsappUrl = buildWhatsAppUrl(
    import.meta.env.VITE_WHATSAPP_NUMBER || MG_OFFICE.whatsappNumber,
    'Hello MG REALTY, I would like to schedule a property consultation.'
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      enquiryType: 'general',
      consentAccepted: false,
      website: '',
    },
  });

  const onSubmit = async (data) => {
    if (data.website) return;
    try {
      const created = await submitEnquiry({
        name: data.name,
        email: data.email,
        phone: data.phone,
        enquiryType: data.enquiryType,
        message: data.message,
        consentAccepted: data.consentAccepted,
        sourcePage: '/contact',
        website: data.website,
      });
      addToast({
        title: 'Consultation Request Sent',
        description: 'Thank you. Our Ahmedabad advisory desk will respond shortly.',
        variant: 'success',
      });
      navigate('/confirmation', {
        state: {
          type: 'Advisory Consultation Request',
          reference: created?.referenceCode || `MG-CON-${Date.now().toString().slice(-6)}`,
        },
      });
    } catch (err) {
      addToast({
        title: 'Unable to Submit Request',
        description: err.response?.data?.message || 'Please check your details and try again.',
        variant: 'error',
      });
    }
  };

  return (
    <>
      <SEOHead
        title="Contact MG REALTY | Gandhinagar & Ahmedabad"
        description="Reach MG REALTY at The Landmark, Gandhinagar (+91 97121 29003) to discuss residential or commercial property requirements across Gandhinagar and Ahmedabad."
        canonicalPath="/contact"
        structuredData={[
          buildRealEstateAgentSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact' },
          ]),
        ]}
      />

      <section className="bg-navy-900 py-20 text-ivory-50">
        <div className="container-luxury">
          <p className="eyebrow-dark">Ahmedabad Advisory Desk</p>
          <h1 className="mt-3 font-display text-h1 font-medium">Contact Us</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-50/80">
            Share your requirements discreetly. No automated spam—every enquiry is reviewed by a
            dedicated property advisor.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory-50">
        <div className="container-luxury grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-ivory-200 bg-white p-7 space-y-5">
              <h2 className="font-display text-h4 font-semibold text-navy-900">
                Direct Channels
              </h2>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 text-gold-700" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-navy-900">
                    Telephone
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal-700">
                    <a href={`tel:${businessPhone}`} className="hover:text-navy-900 underline-offset-2 hover:underline">
                      {formatIndianPhone(businessPhone)}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 text-gold-700" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-navy-900">
                    Business Email
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal-700">
                    <a href={`mailto:${businessEmail}`} className="hover:text-navy-900 underline-offset-2 hover:underline">
                      {businessEmail}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-gold-700" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-navy-900">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-charcoal-700">
                    {officeAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 text-gold-700" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-navy-900">
                    Business Hours
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal-700">
                    Monday – Saturday · 10:00 AM – 7:00 PM IST
                  </p>
                  <p className="text-xs text-charcoal-500">Sunday by prior appointment</p>
                </div>
              </div>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-navy-900/30 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 hover:border-navy-900"
                >
                  <MessageSquare className="h-4 w-4 text-gold-700" />
                  Connect on WhatsApp
                </a>
              )}
            </div>

            <PropertyMap
              locality={MG_OFFICE.building}
              city={MG_OFFICE.city}
              titleLabel="MG REALTY Office · Floor 6, Office 624, The Landmark"
              badgeText="Gandhinagar"
              mapQueryOverride={MG_OFFICE.mapQuery}
            />
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-ivory-200 bg-white p-6 sm:p-10">
              <p className="eyebrow-light">Confidential Form</p>
              <h2 className="mt-1 font-display text-h3 font-medium text-navy-900">
                Schedule a Consultation
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
                <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register('website')} />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    required
                    placeholder="Your name"
                    error={errors.name?.message}
                    {...register('name')}
                  />
                  <Input
                    label="Mobile Number (+91)"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Email Address"
                    type="email"
                    required
                    placeholder="name@example.com"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                  <Select
                    label="Enquiry Purpose"
                    options={[
                      { value: 'general', label: 'Property Buying / Leasing Advisory' },
                      { value: 'sell_property', label: 'List or Sell a Property' },
                      { value: 'callback', label: 'Request a Callback' },
                      { value: 'contact_advisor', label: 'General Consultation' },
                    ]}
                    {...register('enquiryType')}
                  />
                </div>

                <Textarea
                  label="How May We Assist You?"
                  required
                  rows={5}
                  placeholder="Share preferred Ahmedabad localities, residential or commercial requirements, and ideal timeline..."
                  error={errors.message?.message}
                  {...register('message')}
                />

                <Checkbox
                  label="I consent to MG REALTY storing and using these details solely to respond to my enquiry, in line with our Privacy Policy and the DPDP Act."
                  error={errors.consentAccepted?.message}
                  {...register('consentAccepted')}
                />

                <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
                  Submit Consultation Request
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
