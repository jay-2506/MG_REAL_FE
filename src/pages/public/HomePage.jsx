import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Shield, Scale, Landmark, FileCheck2, Lock } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import ArchitecturalImage from '@/components/common/ArchitecturalImage';
import MotionSection from '@/components/common/MotionSection';
import SampleDataNotice from '@/components/common/SampleDataNotice';
import Button from '@/components/ui/Button';
import SignatureSearchBar from '@/components/property/SignatureSearchBar';
import PropertyCard from '@/components/property/PropertyCard';
import { SAMPLE_PROPERTIES, SAMPLE_APPROVED_TESTIMONIALS } from '@/data/sampleProperties';
import { AHMEDABAD_LOCALITIES, matchesLocality } from '@/data/sampleLocalities';
import { buildRealEstateAgentSchema } from '@/utils/seoSchemas';
import { useLocale } from '@/context/LocaleContext';
import { useAuth } from '@/context/AuthContext';
import { fetchPublicProperties } from '@/services/propertyService';

const VALUES = [
  {
    icon: Shield,
    title: 'Trust & Discretion',
    body: 'Every client mandate is handled confidentially, protecting personal details and negotiation posture.',
  },
  {
    icon: Scale,
    title: 'Transparent Counsel',
    body: 'Clear title context, honest pricing perspectives, and unambiguous scope before you commit.',
  },
  {
    icon: Landmark,
    title: 'Ahmedabad Market Depth',
    body: 'Focused coverage across West Ahmedabad, SG Highway, and the GIFT City corridor.',
  },
  {
    icon: FileCheck2,
    title: 'Methodical Due Diligence',
    body: 'Structured guidance through documentation review, RERA checks where applicable, and closing.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Private Consultation',
    description:
      'We listen closely to your purpose, preferred neighbourhoods, timeline, and financial parameters.',
  },
  {
    step: '02',
    title: 'Curated Shortlist',
    description:
      'Receive a focused selection of residential or commercial spaces aligned with your brief—never volume spam.',
  },
  {
    step: '03',
    title: 'Accompanied Site Visits',
    description:
      'Pre-scheduled, unhurried viewings coordinated around your calendar with factual building context.',
  },
  {
    step: '04',
    title: 'Closing Support',
    description:
      'Structured coordination on terms, documentation handoff, and possession formalities.',
  },
];

const SERVICES_OVERVIEW = [
  {
    title: 'Residential Buying & Resale',
    description: 'Apartments, villas, independent bungalows, and plotted developments across Ahmedabad.',
    to: '/residential',
  },
  {
    title: 'Commercial & Corporate Leasing',
    description: 'Grade-A offices, flagship retail showrooms, and commercial floorplates with clear lease terms.',
    to: '/commercial',
  },
  {
    title: 'Advisory & Seller Representation',
    description: 'Positioning, qualified buyer screening, and confidential transaction coordination.',
    to: '/services',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { t } = useLocale();
  const { isAuthenticated } = useAuth();
  const [liveProperties, setLiveProperties] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      setLiveProperties([]);
      return undefined;
    }
    let active = true;
    fetchPublicProperties({ limit: 100 })
      .then(({ properties }) => {
        if (active) setLiveProperties(properties || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const usingSample = liveProperties.length === 0;
  const featured = usingSample
    ? SAMPLE_PROPERTIES.filter((p) => p.isFeatured).slice(0, 4)
    : liveProperties.slice(0, 4);

  const structuredData = buildRealEstateAgentSchema();

  return (
    <>
      <SEOHead
        title="Luxury Real Estate Brokerage & Advisory | Gandhinagar & Ahmedabad"
        description="Find Your Space. Build Your Future. MG REALTY offers discreet residential and commercial real estate advisory in Gandhinagar, Ahmedabad, and GIFT City."
        ogImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90"
        ogImageAlt="Contemporary residential architecture in Gandhinagar & Ahmedabad"
        canonicalPath="/"
        structuredData={structuredData}
      />

      {/* 1. Hero Section */}
      <section className="relative flex min-h-[82vh] sm:min-h-[88vh] items-center bg-navy-900 pt-28 pb-12 sm:pt-24 sm:pb-16">
        <div className="absolute inset-0">
          <ArchitecturalImage
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2560&q=95"
            alt="Contemporary residential architecture in Ahmedabad"
            aspectClass="h-full w-full"
            priority
          />
          <div className="absolute inset-0 bg-navy-950/68" />
        </div>

        <div className="container-luxury relative z-10 w-full">
          <div className="max-w-3xl space-y-6">
            <p className="eyebrow-dark">{t('hero.eyebrow')}</p>
            <h1 className="font-display text-hero font-medium text-ivory-50">
              {t('hero.headline')}
            </h1>
            <p className="font-display text-xl sm:text-2xl italic text-gold-400">
              &ldquo;{t('brand.tagline')}&rdquo;
            </p>
            <p className="max-w-xl text-base leading-relaxed text-ivory-50/85">
              {t('hero.subheadline')}
            </p>
          </div>

          {/* 2. Signature Search Bar */}
          <div className="mt-10 lg:mt-12">
            <SignatureSearchBar />
          </div>
        </div>
      </section>

      {/* 3. Explore by Category */}
      <section className="section-padding bg-ivory-50">
        <div className="container-luxury">
          <MotionSection>
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-light">Curated Mandates</p>
                <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">
                  Explore by Portfolio
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-charcoal-600">
                Thoughtfully segmented advisory for private residences and institutional-grade
                commercial spaces in Ahmedabad.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <Link
                to="/residential"
                className="group relative overflow-hidden rounded-sm border border-ivory-200 bg-navy-900"
              >
                <ArchitecturalImage
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=92"
                  alt="Residential luxury homes in Ahmedabad"
                  aspectClass="aspect-[16/10]"
                  imgClassName="transition-transform duration-600 ease-luxury group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-navy-950/55 transition-colors group-hover:bg-navy-950/65" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-ivory-50">
                  <p className="eyebrow-dark">Private Living</p>
                  <h3 className="mt-2 font-display text-h3 font-medium">Residential Properties</h3>
                  <p className="mt-2 max-w-md text-sm text-ivory-50/80">
                    Apartments, courtyard villas, independent houses, and gated residential plots.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                    Explore Residential <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>

              <Link
                to="/commercial"
                className="group relative overflow-hidden rounded-sm border border-ivory-200 bg-navy-900"
              >
                <ArchitecturalImage
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=92"
                  alt="Commercial office towers and showrooms in Ahmedabad"
                  aspectClass="aspect-[16/10]"
                  imgClassName="transition-transform duration-600 ease-luxury group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-navy-950/55 transition-colors group-hover:bg-navy-950/65" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-ivory-50">
                  <p className="eyebrow-dark">Enterprise Spaces</p>
                  <h3 className="mt-2 font-display text-h3 font-medium">Commercial Properties</h3>
                  <p className="mt-2 max-w-md text-sm text-ivory-50/80">
                    Corporate offices, high-street showrooms, retail spaces, and commercial plots.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                    Explore Commercial <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 4. Featured Properties */}
      <section className="section-padding border-y border-ivory-200 bg-white">
        <div className="container-luxury">
          <MotionSection>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-light">Selected Portfolio</p>
                <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">
                  Featured Properties
                </h2>
              </div>
              <Button variant="gold-link" onClick={() => navigate('/properties')}>
                View All Properties <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            {isAuthenticated ? (
              <>
                {usingSample && <SampleDataNotice className="mb-8" />}

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {featured.map((property) => (
                    <PropertyCard key={property._id} property={property} />
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-sm border border-gold-500/40 bg-ivory-50 px-6 py-12 text-center sm:px-12">
                <Lock className="mx-auto mb-3 h-6 w-6 text-gold-700" strokeWidth={1.5} />
                <h3 className="font-display text-h3 font-medium text-navy-900">
                  Sign In to View Curated Properties
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-charcoal-600">
                  To protect property owner privacy and portfolio discretion, every visitor must
                  sign in or create a free client account before viewing listings.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button
                    variant="primary"
                    onClick={() => navigate('/login', { state: { from: '/properties' } })}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => navigate('/register', { state: { from: '/properties' } })}
                  >
                    Create Account
                  </Button>
                </div>
              </div>
            )}
          </MotionSection>
        </div>
      </section>

      {/* 5. Prime Gandhinagar & Ahmedabad Localities */}
      <section className="section-padding bg-ivory-50">
        <div className="container-luxury">
          <MotionSection>
            <div className="mb-12 max-w-2xl">
              <p className="eyebrow-light">Local Expertise</p>
              <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">
                Prime Gandhinagar &amp; Ahmedabad Localities
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                Explore distinct neighbourhoods across Gandhinagar, West Ahmedabad, and the GIFT City
                financial corridor.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {AHMEDABAD_LOCALITIES.map((loc) => {
                const liveCount = usingSample
                  ? null
                  : liveProperties.filter((p) => matchesLocality(p.locality, loc.name)).length;

                return (
                  <Link
                    key={loc.id}
                    to={`/properties?locality=${encodeURIComponent(loc.name)}`}
                    className="group overflow-hidden rounded-sm border border-ivory-200 bg-white transition-all duration-400 hover:border-gold-500/60 hover:shadow-card"
                  >
                    <ArchitecturalImage
                      src={loc.image}
                      alt={loc.name}
                      aspectClass="aspect-[4/3]"
                      imgClassName="transition-transform duration-600 ease-luxury group-hover:scale-[1.03]"
                    />
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                          {loc.zone}
                        </p>
                        {liveCount !== null && (
                          <span
                            className={`rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                              liveCount > 0
                                ? 'bg-navy-900 text-gold-400'
                                : 'border border-ivory-200 bg-ivory-50 text-charcoal-600'
                            }`}
                          >
                            {liveCount > 0
                              ? `${liveCount} ${liveCount === 1 ? 'Listing' : 'Listings'}`
                              : 'Advisory'}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-h4 font-medium text-navy-900 group-hover:text-gold-700">
                        {loc.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-charcoal-600">{loc.summary}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 6. Why MG REALTY */}
      <section className="section-padding bg-navy-900 text-ivory-50">
        <div className="container-luxury">
          <MotionSection>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-4">
                <p className="eyebrow-dark">Our Ethos</p>
                <h2 className="font-display text-h2 font-medium text-ivory-50">
                  Why Discerning Clients Choose MG REALTY
                </h2>
                <div className="hairline-gold" />
                <div className="border-l-2 border-gold-400 pl-4 py-1">
                  <p className="font-display text-2xl font-medium text-gold-400">
                    10+ Years of Experience
                  </p>
                  <p className="mt-0.5 text-xs text-ivory-50/75">
                    Trusted advisory across Gandhinagar and Ahmedabad corridors.
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-ivory-50/75">
                  We believe real estate advisory should feel calm, factual, and unhurried—built on
                  long-term reputation rather than short-term urgency.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {VALUES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-sm border border-ivory-50/15 bg-navy-800/40 p-6"
                    >
                      <Icon className="h-5 w-5 text-gold-400" strokeWidth={1.5} />
                      <h3 className="mt-4 font-display text-h4 font-medium text-ivory-50">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ivory-50/75">{item.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 7. Services Overview & 8. How It Works */}
      <section className="section-padding bg-white">
        <div className="container-luxury space-y-24">
          <MotionSection>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-light">Advisory Scope</p>
                <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">
                  Our Services
                </h2>
              </div>
              <Button variant="gold-link" onClick={() => navigate('/services')}>
                View Full Service Scope <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {SERVICES_OVERVIEW.map((srv) => (
                <Link
                  key={srv.title}
                  to={srv.to}
                  className="rounded-sm border border-ivory-200 bg-ivory-50/60 p-7 transition-colors hover:border-gold-500"
                >
                  <h3 className="font-display text-h4 font-medium text-navy-900">{srv.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                    {srv.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </MotionSection>

          <MotionSection>
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow-light">Advisory Process</p>
              <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">How It Works</h2>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="border-t border-gold-500/50 pt-5">
                  <span className="font-display text-3xl font-medium text-gold-700">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-h5 font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 9. Client Testimonials — rendered ONLY when genuine approved testimonials exist */}
      {SAMPLE_APPROVED_TESTIMONIALS.length > 0 && (
        <section className="section-padding border-t border-ivory-200 bg-ivory-50">
          <div className="container-luxury">
            <p className="eyebrow-light">Client Perspectives</p>
            <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">
              In Their Own Words
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {SAMPLE_APPROVED_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item._id}
                  className="rounded-sm border border-ivory-200 bg-white p-7"
                >
                  <p className="font-display text-lg italic leading-relaxed text-navy-900">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
                    {item.clientName} · {item.localityOrContext}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Consultation CTA */}
      <section className="section-padding border-t border-ivory-200 bg-ivory-50">
        <div className="container-luxury">
          <div className="rounded-sm border border-gold-500/40 bg-navy-900 px-6 py-14 text-center text-ivory-50 sm:px-12 lg:py-20">
            <Compass className="mx-auto mb-5 h-7 w-7 text-gold-400" strokeWidth={1.4} />
            <p className="eyebrow-dark">Private Advisory</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-h2 font-medium">
              Begin a Confidential Conversation About Your Next Property
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory-50/75">
              Whether acquiring a family residence, leasing a corporate floorplate, or positioning an
              asset for sale in Ahmedabad, our advisors are ready to assist.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button variant="gold-solid" onClick={() => navigate('/contact?intent=consultation')}>
                Schedule a Consultation
              </Button>
              <Button variant="outline-light" onClick={() => navigate('/properties')}>
                Browse Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
