import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Button from '@/components/ui/Button';

export default function ConfirmationPage() {
  const { state } = useLocation();
  const type = state?.type || 'Request Received';
  const reference = state?.reference || 'MG-REF-PENDING';
  const propertyTitle = state?.propertyTitle;

  return (
    <>
      <SEOHead title="Confirmation" noIndex canonicalPath="/confirmation" />
      <section className="section-padding bg-ivory-50">
        <div className="container-luxury max-w-xl">
          <div className="rounded-sm border border-gold-500/40 bg-white p-8 sm:p-12 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-gold-700" strokeWidth={1.5} />
            <p className="mt-4 eyebrow-light">Confirmation</p>
            <h1 className="mt-2 font-display text-h2 font-medium text-navy-900">{type}</h1>
            {propertyTitle && (
              <p className="mt-2 text-sm font-medium text-navy-900">{propertyTitle}</p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
              Thank you for contacting MG REALTY. Your reference code is{' '}
              <strong className="text-navy-900">{reference}</strong>. An advisor will follow up
              during Ahmedabad business hours.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/properties">
                <Button variant="primary">Continue Browsing</Button>
              </Link>
              <Link to="/">
                <Button variant="secondary">Return Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
