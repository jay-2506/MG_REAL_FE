import { Link } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';
import Button from '@/components/ui/Button';

export default function ServerErrorPage() {
  return (
    <>
      <SEOHead title="Service Interruption" noIndex />
      <div className="flex min-h-screen flex-col items-center justify-center bg-ivory-50 px-6 py-20 text-center">
        <BrandLogo variant="monogram" tone="dark" size="lg" />
        <p className="mt-6 eyebrow-light">Error 500</p>
        <h1 className="mt-2 font-display text-h1 font-medium text-navy-900">
          Temporary Service Interruption
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal-600">
          We encountered an unexpected issue while preparing this page. Please refresh or return to
          our home page.
        </p>
        <div className="mt-8 flex gap-3">
          <Button variant="primary" onClick={() => window.location.reload()}>
            Refresh Page
          </Button>
          <Link to="/">
            <Button variant="secondary">Return Home</Button>
          </Link>
        </div>
      </div>
    </>
  );
}
