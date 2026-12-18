import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import Input from '@/components/ui/Input';
import Toggle from '@/components/ui/Toggle';
import Button from '@/components/ui/Button';
import { profileSchema } from '@/validators/accountSchemas';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function AccountProfilePage() {
  const { user, updateLocalUser } = useAuth();
  const { addToast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      preferredLocalities: 'Bodakdev, Prahlad Nagar, Thaltej',
      marketingConsent: Boolean(user?.marketingConsent),
    },
  });

  const marketingConsent = watch('marketingConsent');

  const onSubmit = (data) => {
    updateLocalUser(data);
    addToast({
      title: 'Preferences Saved',
      description: 'Your concierge profile has been updated.',
      variant: 'success',
    });
  };

  return (
    <>
      <SEOHead title="Profile & Preferences" noIndex canonicalPath="/account/profile" />
      <div className="space-y-6 rounded-sm border border-ivory-200 bg-white p-6 sm:p-8">
        <div>
          <h2 className="font-display text-h3 font-medium text-navy-900">
            Personal Profile &amp; Privacy
          </h2>
          <p className="mt-1 text-sm text-charcoal-600">
            Update your contact preferences and communication consent.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-xl" noValidate>
          <Input
            label="Full Name"
            required
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <Input
            label="Registered Email"
            value={user?.email || ''}
            disabled
            helperText="Contact advisory support to change your verified login email."
          />
          <Input
            label="Mobile Number (+91)"
            required
            error={errors.phone?.message}
            {...register('phone')}
          />
          <Input
            label="Preferred Ahmedabad Localities"
            placeholder="e.g. Bodakdev, Satellite, SG Highway"
            {...register('preferredLocalities')}
          />

          <div className="border-t border-ivory-200 pt-5">
            <Toggle
              checked={Boolean(marketingConsent)}
              onChange={(val) => setValue('marketingConsent', val)}
              label="Curated Portfolio Updates (DPDP Opt-In)"
              description="Receive occasional notes on newly published Ahmedabad listings matching your preferences."
            />
          </div>

          <Button type="submit" variant="primary">
            Save Preferences
          </Button>
        </form>

        <div className="border-t border-ivory-200 pt-5 text-xs text-charcoal-600">
          Need to request data correction or account deletion under the DPDP Act?{' '}
          <Link to="/legal/data-request" className="font-semibold text-navy-900 underline">
            Submit a Data Request
          </Link>
          .
        </div>
      </div>
    </>
  );
}
