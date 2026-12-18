import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { forgotPasswordSchema } from '@/validators/authSchemas';

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(forgotPasswordSchema) });

  return (
    <>
      <SEOHead title="Reset Password" noIndex canonicalPath="/forgot-password" />
      <div className="flex min-h-screen items-center justify-center bg-ivory-50 px-4 py-16">
        <div className="w-full max-w-md space-y-6 rounded-sm border border-ivory-200 bg-white p-8 shadow-card">
          <div className="text-center">
            <Link to="/" className="inline-block">
              <BrandLogo tone="dark" size="md" />
            </Link>
            <h1 className="mt-6 font-display text-h2 font-medium text-navy-900">
              Reset Password
            </h1>
          </div>

          {submitted ? (
            <div className="space-y-4 text-center text-sm text-charcoal-700">
              <p>
                If an account matches that email address, a single-use password reset link valid
                for 15 minutes will be dispatched.
              </p>
              <Link to="/login" className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 underline">
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit(() => setSubmitted(true))} className="space-y-4" noValidate>
              <Input
                label="Registered Email Address"
                type="email"
                required
                error={errors.email?.message}
                {...register('email')}
              />
              <Button type="submit" variant="primary" className="w-full">
                Send Reset Link
              </Button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
