import { Link } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';
import Button from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead title="Page Not Found" noIndex />
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-ivory-50 px-6 py-20 text-center">
        <BrandLogo variant="monogram" tone="dark" size="lg" />
        <p className="mt-6 eyebrow-light">Error 404</p>
        <h1 className="mt-2 font-display text-h1 font-medium text-navy-900">
          This Space Could Not Be Found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal-600">
          The page or property listing you requested may have moved or been archived.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/">
            <Button variant="primary">Return Home</Button>
          </Link>
          <Link to="/properties">
            <Button variant="secondary">Browse Properties</Button>
          </Link>
        </div>
      </div>
    </>
  );
}
