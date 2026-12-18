import { useNavigate } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Button from '@/components/ui/Button';
import { buildBreadcrumbSchema } from '@/utils/seoSchemas';

const SERVICES = [
  {
    title: '1. Residential Buying Assistance',
    summary: 'Structured search, shortlisting, site visits, and offer coordination for homebuyers.',
    included: [
      'Requirement discovery and locality matching across Ahmedabad',
      'Curated shortlists and accompanied site inspections',
      'Offer facilitation and coordination with developer or seller',
    ],
    notIncluded: [
      'Independent legal title certification (independent property advocate recommended)',
      'Guaranteed bank loan sanction or interest-rate commitments',
    ],
  },
  {
    title: '2. Selling Assistance',
    summary: 'Discreet property positioning and qualified buyer screening for residential and commercial owners.',
    included: [
      'Comparative market positioning based on recent locality context',
      'Professional presentation and qualified buyer screening',
      'Coordinated viewings and term-sheet facilitation',
    ],
    notIncluded: [
      'Guaranteed sale timeline or assured minimum sale price',
      'Capital gains tax filing or statutory accounting advice',
    ],
  },
  {
    title: '3. Residential Rentals',
    summary: 'Executive and family rental placements across gated apartments and villas.',
    included: [
      'Tenant-landlord requirement matching and accompanied viewings',
      'Coordination of commercial terms, security deposit, and handover checklist',
    ],
    notIncluded: [
      'Ongoing property management, repairs, or rent collection after handover',
      'Society NOC issuance (subject to respective housing society rules)',
    ],
  },
  {
    title: '4. Commercial Leasing',
    summary: 'Office floorplates, retail bays, and showrooms matched to operational requirements.',
    included: [
      'Area, frontage, parking, and permitted-usage assessment',
      'Coordination of LOI, lock-in period, escalation, and fit-out window terms',
    ],
    notIncluded: [
      'Fire NOC, municipal trade licensing, or interior contracting',
      'Binding legal drafting (handled by qualified legal counsel)',
    ],
  },
  {
    title: '5. Property Consultation',
    summary: 'Objective advisory sessions for families or businesses weighing buy, hold, or lease options.',
    included: [
      'Locality comparison, connectivity context, and supply overview in Ahmedabad',
      'Transparent discussion of transaction costs, timelines, and key risks',
    ],
    notIncluded: [
      'Formal certified valuation reports for banking or court purposes',
    ],
  },
  {
    title: '6. Investment Guidance',
    summary: 'Long-term real estate perspective grounded in local demand drivers and liquidity.',
    included: [
      'Micro-market rental demand and infrastructure corridor assessment',
      'Comparison across residential, plotted, and commercial asset formats',
    ],
    notIncluded: [
      'Guaranteed appreciation figures, assured yields, or SEBI-regulated financial advice',
    ],
  },
  {
    title: '7. New Project Assistance',
    summary: 'Guided evaluation of under-construction and newly launched Ahmedabad developments.',
    included: [
      'Floor-plan walkthroughs, developer track-record context, and payment-schedule review',
      'RERA registration reference verification where publicly available',
    ],
    notIncluded: [
      'Developer construction warranties or possession delay indemnification',
    ],
  },
];

export default function ServicesPage() {
  const navigate = useNavigate();

  return (
    <>
      <SEOHead
        title="Real Estate Advisory Services | Gandhinagar & Ahmedabad"
        description="Explore MG REALTY’s residential, commercial, leasing, and advisory services across Gandhinagar and Ahmedabad with transparent scope and limitations."
        canonicalPath="/services"
        structuredData={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <section className="bg-navy-900 py-20 text-ivory-50">
        <div className="container-luxury max-w-4xl">
          <p className="eyebrow-dark">Transparent Scope</p>
          <h1 className="mt-3 font-display text-h1 font-medium">Advisory Services</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-50/80">
            Trust begins with clarity. For every service below, we state plainly what MG REALTY
            provides and where independent legal, tax, or statutory professionals should be
            engaged.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory-50">
        <div className="container-luxury space-y-6">
          {SERVICES.map((srv) => (
            <article
              key={srv.title}
              className="rounded-sm border border-ivory-200 bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-h3 font-medium text-navy-900">{srv.title}</h2>
              <p className="mt-2 max-w-prose text-sm text-charcoal-600">{srv.summary}</p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-ivory-200 pt-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-900">
                    What Is Included
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {srv.included.map((line) => (
                      <li key={line} className="flex items-start gap-2 text-sm text-charcoal-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-500">
                    Scope Limitations (Not Included)
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {srv.notIncluded.map((line) => (
                      <li key={line} className="flex items-start gap-2 text-sm text-charcoal-600">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}

          <div className="pt-8 text-center">
            <Button variant="primary" size="lg" onClick={() => navigate('/contact?intent=consultation')}>
              Schedule a Service Consultation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
