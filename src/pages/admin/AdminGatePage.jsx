import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';
import AdminLayout from '@/components/layout/AdminLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { loginSchema } from '@/validators/authSchemas';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function AdminGatePage() {
  const { authLoading, isAdmin, loginAdminWithCredentials } = useAuth();
  const { addToast } = useToast();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-50 p-6">
        <div className="w-full max-w-md space-y-4">
          <Skeleton className="h-10 w-40 mx-auto" />
          <Skeleton className="h-72 w-full" />
        </div>
      </div>
    );
  }

  if (isAdmin) {
    return <AdminLayout />;
  }

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const loggedIn = await loginAdminWithCredentials(values);
      addToast({
        title: 'Admin Session Active',
        description: `Signed in as ${loggedIn.email}`,
        variant: 'success',
      });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Unable to sign in. Ensure the backend server is running and credentials are valid.';
      setServerError(msg);
    }
  };

  return (
    <>
      <SEOHead title="Admin Sign In" noIndex canonicalPath="/admin" />
      <div className="flex min-h-screen items-center justify-center bg-navy-900 px-4 py-16">
        <div className="w-full max-w-md space-y-6 rounded-sm border border-gold-400/40 bg-white p-8 shadow-elevated">
          <div className="text-center">
            <Link to="/" className="inline-block">
              <BrandLogo tone="dark" size="md" />
            </Link>
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-sm bg-ivory-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
              <Lock className="h-3 w-3" />
              Single-Admin Portal
            </div>
            <h1 className="mt-3 font-display text-h2 font-medium text-navy-900">
              MG REALTY Admin
            </h1>
            <p className="mt-1 text-xs text-charcoal-600">
              Restricted exclusively to the designated MG REALTY administrator.
            </p>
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
              label="Administrator Email"
              type="email"
              required
              autoComplete="username"
              placeholder="admin@example.com"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Enter administrator password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full">
              Sign In to Admin Panel
            </Button>
          </form>

          <p className="text-center text-xs text-charcoal-500">
            <Link to="/" className="underline hover:text-navy-900">
              &larr; Return to MG REALTY website
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
