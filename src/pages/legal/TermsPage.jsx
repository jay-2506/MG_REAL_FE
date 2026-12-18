import SEOHead from '@/components/common/SEOHead';

export default function TermsPage() {
  return (
    <>
      <SEOHead title="Terms & Conditions" canonicalPath="/legal/terms-and-conditions" />
      <article className="section-padding bg-ivory-50">
        <div className="container-luxury max-w-3xl space-y-8 rounded-sm border border-ivory-200 bg-white p-8 sm:p-12">
          <div>
            <p className="eyebrow-light">Legal Terms</p>
            <h1 className="mt-2 font-display text-h1 font-medium text-navy-900">
              Terms &amp; Conditions
            </h1>
          </div>

          <section className="space-y-3 text-sm leading-relaxed text-charcoal-700">
            <h2 className="font-display text-h4 font-medium text-navy-900">1. Advisory Scope</h2>
            <p>
              MG REALTY provides real estate brokerage and property consultation services in
              Ahmedabad, Gujarat. Property specifications, prices, and availability are subject to
              owner/developer confirmation and independent legal due diligence.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-charcoal-700">
            <h2 className="font-display text-h4 font-medium text-navy-900">
              2. Acceptable Use
            </h2>
            <p>
              Automated scraping, unauthorized redistribution of listing photography, or submission
              of misleading enquiries is prohibited. Disputes are subject to the jurisdiction of
              courts in Ahmedabad, Gujarat, India.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
