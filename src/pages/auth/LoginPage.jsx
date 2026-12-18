import { useState } from 'react';
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { loginSchema } from '@/validators/authSchemas';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, authLoading, loginWithCredentials } = useAuth();
  const { addToast } = useToast();
  const [serverError, setServerError] = useState('');
  const [userNotFound, setUserNotFound] = useState(false);
  const [attemptedEmail, setAttemptedEmail] = useState('');
  const redirectTo = location.state?.from || '/';
  const authNotice = location.state?.authNotice;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  if (!authLoading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const onSubmit = async (values) => {
    setServerError('');
    setUserNotFound(false);
    setAttemptedEmail(values.email);
    try {
      const user = await loginWithCredentials(values);
      addToast({
        title: 'Signed In',
        description: `Welcome back, ${user.fullName}.`,
        variant: 'success',
      });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      const code = err.response?.data?.code;
      setUserNotFound(code === 'USER_NOT_FOUND' || err.response?.status === 404);
      setServerError(
        err.response?.data?.message || 'Unable to sign in. Please verify your credentials.'
      );
    }
  };

  return (
    <>
      <SEOHead title="Sign In" noIndex canonicalPath="/login" />
      <div className="flex min-h-screen items-center justify-center bg-ivory-50 px-4 py-16">
        <div className="w-full max-w-md space-y-6 rounded-sm border border-ivory-200 bg-white p-8 shadow-card">
          <div className="text-center">
            <BrandLogo tone="dark" size="md" />
            <p className="mt-4 font-display text-lg italic text-gold-700">
              &ldquo;Find Your Space. Build Your Future.&rdquo;
            </p>
            <h1 className="mt-2 font-display text-h2 font-medium text-navy-900">
              Welcome to MG REALTY
            </h1>
            <p className="mt-1 text-xs text-charcoal-600">
              Please sign in or create an account to enter the Ahmedabad advisory platform.
            </p>
          </div>

          {/* Entry Tab Switcher: Sign In / Sign Up */}
          <div className="grid grid-cols-2 gap-1 rounded-sm border border-ivory-200 bg-ivory-50 p-1">
            <span className="rounded-sm bg-navy-900 py-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50">
              Sign In
            </span>
            <Link
              to="/register"
              state={{ from: redirectTo }}
              className="rounded-sm py-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700 transition-colors hover:text-navy-900"
            >
              Sign Up
            </Link>
          </div>

          {authNotice && !serverError && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-sm border border-gold-500/50 bg-ivory-50 p-3.5 text-xs leading-relaxed text-navy-900"
            >
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700" aria-hidden="true" />
              <span>{authNotice}</span>
            </div>
          )}

          {serverError && (
            <div
              role="alert"
              className="rounded-sm border border-crimson-700/50 bg-crimson-50 p-3.5 text-xs font-medium text-crimson-800 space-y-2"
            >
              <p>{serverError}</p>
              {userNotFound && (
                <Link
                  to="/register"
                  state={{ from: redirectTo, prefillEmail: attemptedEmail }}
                  className="inline-block font-semibold uppercase tracking-[0.12em] text-crimson-700 underline hover:text-navy-900"
                >
                  Sign up first &rarr;
                </Link>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="Email Address"
              type="email"
              required
              autoComplete="email"
              placeholder="name@domain.com"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Enter password"
              error={errors.password?.message}
              {...register('password')}
            />
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-gold-700 hover:text-navy-900">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full">
              Sign In
            </Button>
          </form>

          <p className="text-center text-xs text-charcoal-600">
            New to MG REALTY?{' '}
            <Link
              to="/register"
              state={{ from: redirectTo }}
              className="font-semibold text-navy-900 underline"
            >
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
