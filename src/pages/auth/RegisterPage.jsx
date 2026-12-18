import { useState } from 'react';
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';
import Input from '@/components/ui/Input';
import Checkbox from '@/components/ui/Checkbox';
import Button from '@/components/ui/Button';
import { registerSchema } from '@/validators/authSchemas';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, authLoading, registerAccount } = useAuth();
  const { addToast } = useToast();
  const [serverError, setServerError] = useState('');
  const redirectTo = location.state?.from || '/';

  const prefillEmail = location.state?.prefillEmail || '';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: prefillEmail,
      privacyConsent: false,
      marketingConsent: false,
    },
  });

  if (!authLoading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const onSubmit = async (values) => {
    setServerError('');
    try {
      await registerAccount({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        password: values.password,
        privacyConsent: values.privacyConsent,
        marketingConsent: Boolean(values.marketingConsent),
      });
      addToast({
        title: 'Account Created',
        description: 'Welcome to MG REALTY.',
        variant: 'success',
      });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Unable to create account. Please check your details.'
      );
    }
  };

  return (
    <>
      <SEOHead title="Create Account" noIndex canonicalPath="/register" />
      <div className="flex min-h-screen items-center justify-center bg-ivory-50 px-4 py-16">
        <div className="w-full max-w-lg space-y-6 rounded-sm border border-ivory-200 bg-white p-8 shadow-card">
          <div className="text-center">
            <BrandLogo tone="dark" size="md" />
            <p className="mt-4 font-display text-lg italic text-gold-700">
              &ldquo;Find Your Space. Build Your Future.&rdquo;
            </p>
            <h1 className="mt-2 font-display text-h2 font-medium text-navy-900">
              Create Client Account
            </h1>
            <p className="mt-1 text-xs text-charcoal-600">
              Sign up to enter MG REALTY, explore curated Ahmedabad properties, and book visits.
            </p>
          </div>

          {/* Entry Tab Switcher: Sign In / Sign Up */}
          <div className="grid grid-cols-2 gap-1 rounded-sm border border-ivory-200 bg-ivory-50 p-1">
            <Link
              to="/login"
              state={{ from: redirectTo }}
              className="rounded-sm py-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700 transition-colors hover:text-navy-900"
            >
              Sign In
            </Link>
            <span className="rounded-sm bg-navy-900 py-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50">
              Sign Up
            </span>
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-sm border border-crimson-700/50 bg-crimson-50 p-3 text-xs font-medium text-crimson-800"
            >
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="Full Name"
              required
              placeholder="Your full name"
              helperText="Letters and spaces only (2–100 characters)"
              error={errors.fullName?.message}
              {...register('fullName')}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Email Address"
                type="email"
                required
                placeholder="name@domain.com"
                error={errors.email?.message}
                {...register('email')}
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Password"
                type="password"
                required
                helperText="8–64 chars: A-Z, a-z, 0-9, symbol, no spaces"
                error={errors.password?.message}
                {...register('password')}
              />
              <Input
                label="Confirm Password"
                type="password"
                required
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
              />
            </div>

            <Checkbox
              label={
                <span>
                  I agree to the{' '}
                  <Link to="/legal/terms-and-conditions" className="underline text-navy-900">
                    Terms &amp; Conditions
                  </Link>{' '}
                  and{' '}
                  <Link to="/legal/privacy-policy" className="underline text-navy-900">
                    Privacy Policy
                  </Link>
                  .
                </span>
              }
              error={errors.privacyConsent?.message}
              {...register('privacyConsent')}
            />
            <Checkbox
              label="Optional: Receive curated Ahmedabad market updates from MG REALTY (opt-in)."
              {...register('marketingConsent')}
            />

            <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full">
              Create Account &amp; Enter
            </Button>
          </form>

          <p className="text-center text-xs text-charcoal-600">
            Already registered?{' '}
            <Link
              to="/login"
              state={{ from: redirectTo }}
              className="font-semibold text-navy-900 underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
