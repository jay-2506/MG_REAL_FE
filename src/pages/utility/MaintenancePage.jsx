import SEOHead from '@/components/common/SEOHead';
import BrandLogo from '@/components/brand/BrandLogo';

export default function MaintenancePage() {
  return (
    <>
      <SEOHead title="Scheduled Maintenance" noIndex />
      <div className="flex min-h-screen flex-col items-center justify-center bg-navy-900 px-6 py-20 text-center text-ivory-50">
        <BrandLogo tone="light" size="lg" />
        <p className="mt-8 eyebrow-dark">Scheduled Enhancement</p>
        <h1 className="mt-2 font-display text-h1 font-medium">
          Refining Your Advisory Experience
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-50/75">
          MG REALTY is undergoing brief scheduled maintenance. We will be back online shortly.
        </p>
      </div>
    </>
  );
}
