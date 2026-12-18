import { Link } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead title="Privacy Policy" canonicalPath="/legal/privacy-policy" />
      <article className="section-padding bg-ivory-50">
        <div className="container-luxury max-w-3xl space-y-8 rounded-sm border border-ivory-200 bg-white p-8 sm:p-12">
          <div>
            <p className="eyebrow-light">Legal &amp; DPDP Alignment</p>
            <h1 className="mt-2 font-display text-h1 font-medium text-navy-900">Privacy Policy</h1>
            <p className="mt-2 text-xs text-charcoal-500">
              MG REALTY · Ahmedabad, Gujarat, India
            </p>
          </div>

          <section className="space-y-3 text-sm leading-relaxed text-charcoal-700">
            <h2 className="font-display text-h4 font-medium text-navy-900">1. Data Minimisation</h2>
            <p>
              MG REALTY collects only the personal information strictly necessary to respond to your
              property enquiries, coordinate site visits, or manage your Client Concierge account
              (such as your name, email address, Indian mobile number, and property preferences).
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-charcoal-700">
            <h2 className="font-display text-h4 font-medium text-navy-900">
              2. Consent &amp; Purpose Limitation (DPDP Act)
            </h2>
            <p>
              Personal data is processed solely for the explicit purpose consented to at collection.
              Marketing or portfolio updates require a separate, explicit opt-in and may be
              withdrawn at any time. We never sell or rent personal data to third parties, and we
              do not store payment card data.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-charcoal-700">
            <h2 className="font-display text-h4 font-medium text-navy-900">
              3. Your Rights to Correction &amp; Erasure
            </h2>
            <p>
              You may request access, correction, or deletion of your personal data at any time via
              our{' '}
              <Link to="/legal/data-request" className="font-semibold text-navy-900 underline">
                Data Correction &amp; Deletion Request Page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
