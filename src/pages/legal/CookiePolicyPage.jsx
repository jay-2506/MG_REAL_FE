import SEOHead from '@/components/common/SEOHead';

export default function CookiePolicyPage() {
  return (
    <>
      <SEOHead title="Cookie Policy" canonicalPath="/legal/cookie-policy" />
      <article className="section-padding bg-ivory-50">
        <div className="container-luxury max-w-3xl space-y-6 rounded-sm border border-ivory-200 bg-white p-8 sm:p-12">
          <p className="eyebrow-light">Transparency</p>
          <h1 className="font-display text-h1 font-medium text-navy-900">Cookie Policy</h1>
          <p className="text-sm leading-relaxed text-charcoal-700">
            MG REALTY uses strictly necessary HttpOnly, Secure, SameSite cookies for authenticated
            sessions and CSRF protection, alongside local preference storage for your saved
            shortlist and cookie consent choices. We do not use intrusive cross-site advertising
            trackers.
          </p>
        </div>
      </article>
    </>
  );
}
