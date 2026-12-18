import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { resetPasswordSchema } from '@/validators/authSchemas';
import { useToast } from '@/context/ToastContext';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(resetPasswordSchema) });

  const onSubmit = () => {
    addToast({
      title: 'Password Updated',
      description: 'You may now sign in with your new credentials.',
      variant: 'success',
    });
    navigate('/login');
  };

  return (
    <>
      <SEOHead title="Choose New Password" noIndex canonicalPath="/reset-password" />
      <div className="flex min-h-screen items-center justify-center bg-ivory-50 px-4 py-16">
        <div className="w-full max-w-md space-y-6 rounded-sm border border-ivory-200 bg-white p-8 shadow-card">
          <div className="text-center">
            <Link to="/" className="inline-block">
              <BrandLogo tone="dark" size="md" />
            </Link>
            <h1 className="mt-6 font-display text-h2 font-medium text-navy-900">
              Set New Password
            </h1>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="New Password"
              type="password"
              required
              helperText="Min 10 characters with uppercase, lowercase, number, and symbol"
              error={errors.password?.message}
              {...register('password')}
            />
            <Input
              label="Confirm New Password"
              type="password"
              required
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
            <Button type="submit" variant="primary" className="w-full">
              Update Password
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}
