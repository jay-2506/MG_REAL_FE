import SEOHead from '@/components/common/SEOHead';

export default function DisclaimerPage() {
  return (
    <>
      <SEOHead title="Disclaimer" canonicalPath="/legal/disclaimer" />
      <article className="section-padding bg-ivory-50">
        <div className="container-luxury max-w-3xl space-y-6 rounded-sm border border-ivory-200 bg-white p-8 sm:p-12">
          <p className="eyebrow-light">Information Accuracy</p>
          <h1 className="font-display text-h1 font-medium text-navy-900">Disclaimer</h1>
          <p className="text-sm leading-relaxed text-charcoal-700">
            All architectural descriptions, carpet/built-up measurements, pricing indications, and
            locality context on this platform are presented in good faith for informational
            guidance. Prospective buyers and lessees are advised to verify statutory approvals,
            Gujarat RERA records where applicable, and title documents independently before
            executing binding agreements.
          </p>
          <p className="text-sm leading-relaxed text-charcoal-700">
            Listings labelled &ldquo;Sample Preview&rdquo; during Phase 1 development are
            illustrative placeholders and do not represent live commercial offers.
          </p>
        </div>
      </article>
    </>
  );
}
