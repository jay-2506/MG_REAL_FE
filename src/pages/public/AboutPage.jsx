import { useNavigate } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import Button from '@/components/ui/Button';
import { MG_OFFICE } from '@/data/brandOffice';
import { buildBreadcrumbSchema, buildRealEstateAgentSchema } from '@/utils/seoSchemas';

const PRINCIPLES = [
  {
    title: 'Trust & Confidentiality',
    body: 'Client briefs, financial budgets, and owner contact details are never disclosed publicly or shared without consent.',
  },
  {
    title: 'Transparency First',
    body: 'We distinguish clearly between verified records and pending documentation—never attaching unverified claims.',
  },
  {
    title: 'Professional Rigour',
    body: 'Calm, prepared site visits and structured transaction coordination from initial shortlist to handover.',
  },
  {
    title: 'Local Market Depth',
    body: 'Dedicated advisory focus across Ahmedabad’s residential and commercial corridors, including SG Highway and GIFT City.',
  },
];

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <>
      <SEOHead
        title="About MG REALTY | Gandhinagar & Ahmedabad"
        description="Learn about MG REALTY’s customer-first real estate advisory philosophy, 10+ years of market experience, and transparent process in Gandhinagar and Ahmedabad."
        canonicalPath="/about"
        structuredData={[
          buildRealEstateAgentSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      <section className="bg-navy-900 py-20 text-ivory-50">
        <div className="container-luxury max-w-4xl">
          <p className="eyebrow-dark">About MG REALTY · {MG_OFFICE.experience}</p>
          <h1 className="mt-3 font-display text-h1 font-medium">
            A Discreet Property Advisory Built on Over a Decade of Market Trust
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-50/80">
            Backed by 10+ years of hands-on real estate experience across Gandhinagar and Ahmedabad,
            MG REALTY guides residential and commercial decisions without urgency tactics or noise.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory-50">
        <div className="container-luxury space-y-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-sm border border-ivory-200 bg-white p-8">
              <p className="eyebrow-light">Our Mission</p>
              <h2 className="mt-2 font-display text-h3 font-medium text-navy-900">
                Clarity in Every Space Decision
              </h2>
              <p className="mt-4 leading-relaxed text-charcoal-700">
                To represent buyers, sellers, and tenants in Ahmedabad with verified facts, calm
                negotiation support, and unwavering respect for their time and capital.
              </p>
            </div>
            <div className="lg:col-span-6 rounded-sm border border-ivory-200 bg-white p-8">
              <p className="eyebrow-light">Our Vision</p>
              <h2 className="mt-2 font-display text-h3 font-medium text-navy-900">
                Enduring Client Relationships
              </h2>
              <p className="mt-4 leading-relaxed text-charcoal-700">
                To set a dependable benchmark for transparent property consultancy in Gujarat—where
                every recommendation is grounded in market reality and client suitability.
              </p>
            </div>
          </div>

          {/* Values */}
          <div>
            <p className="eyebrow-light">Core Values</p>
            <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">
              How We Work
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PRINCIPLES.map((item) => (
                <div key={item.title} className="rounded-sm border border-ivory-200 bg-white p-6">
                  <h3 className="font-display text-h4 font-medium text-navy-900">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-600">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Established Advisory Profile */}
          <div className="rounded-sm border border-gold-500/50 bg-ivory-100 p-8">
            <p className="eyebrow-light">Established Practice</p>
            <h2 className="mt-2 font-display text-h4 font-semibold text-navy-900">
              10+ Years of Real Estate Advisory · Gandhinagar &amp; Ahmedabad
            </h2>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-charcoal-700">
              Operating from <strong>{MG_OFFICE.fullAddress}</strong>, MG REALTY brings over ten
              years of practical brokerage, valuation perspective, and transaction coordination
              across residential and commercial corridors. Additional statutory or leadership
              particulars are published only when officially confirmed.
            </p>
            <div className="mt-6">
              <Button variant="primary" onClick={() => navigate('/contact')}>
                Connect With Our Advisory Desk
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
