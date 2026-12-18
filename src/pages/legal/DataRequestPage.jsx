import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import SEOHead from '@/components/common/SEOHead';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import { dataRequestSchema } from '@/validators/enquirySchemas';
import { useToast } from '@/context/ToastContext';

export default function DataRequestPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(dataRequestSchema),
    defaultValues: { requestType: 'correction', website: '' },
  });

  const onSubmit = (data) => {
    if (data.website) return;
    addToast({
      title: 'DPDP Request Logged',
      description: 'Your data correction/deletion request has been queued for verification.',
      variant: 'success',
    });
    navigate('/confirmation', {
      state: {
        type: 'DPDP Data Correction / Deletion Request',
        reference: `MG-DPDP-${Date.now().toString().slice(-6)}`,
      },
    });
  };

  return (
    <>
      <SEOHead title="Data Correction & Deletion Request" canonicalPath="/legal/data-request" />
      <section className="section-padding bg-ivory-50">
        <div className="container-luxury max-w-2xl">
          <div className="rounded-sm border border-ivory-200 bg-white p-8 sm:p-10">
            <p className="eyebrow-light">DPDP Act Compliance</p>
            <h1 className="mt-2 font-display text-h1 font-medium text-navy-900">
              Data Correction &amp; Deletion
            </h1>
            <p className="mt-2 text-sm text-charcoal-600">
              Exercise your right to review, correct, or erase personal records held by MG REALTY.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
              <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register('website')} />
              <Input
                label="Full Name"
                required
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Email Address"
                  type="email"
                  required
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label="Mobile Number (+91)"
                  type="tel"
                  required
                  error={errors.phone?.message}
                  {...register('phone')}
                />
              </div>
              <Select
                label="Request Type"
                options={[
                  { value: 'correction', label: 'Data Correction / Update' },
                  { value: 'deletion', label: 'Account & Personal Data Deletion' },
                  { value: 'access_summary', label: 'Summary of Stored Data' },
                  { value: 'consent_withdrawal', label: 'Withdraw Marketing Consent' },
                ]}
                {...register('requestType')}
              />
              <Textarea
                label="Request Details"
                required
                rows={4}
                placeholder="Describe the record or correction requested..."
                error={errors.details?.message}
                {...register('details')}
              />
              <Button type="submit" variant="primary">
                Submit Data Request
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
