import { Link } from 'react-router-dom';
import BrandLogo from '@/components/brand/BrandLogo';
import { FOOTER_QUICK_LINKS, FOOTER_CATEGORIES, FOOTER_LEGAL_LINKS } from '@/data/navigation';
import { MG_OFFICE } from '@/data/brandOffice';
import { formatIndianPhone } from '@/utils/formatPhone';

export default function Footer() {
  const businessPhone = import.meta.env.VITE_BUSINESS_PHONE || MG_OFFICE.phone;
  const businessEmail = import.meta.env.VITE_BUSINESS_EMAIL || MG_OFFICE.email;
  const officeAddress = import.meta.env.VITE_OFFICE_ADDRESS || MG_OFFICE.fullAddress;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold-400/30 bg-navy-900 text-ivory-50">
      <div className="container-luxury py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo tone="light" size="md" />
            <p className="font-display text-xl italic text-gold-400">
              &ldquo;Find Your Space. Build Your Future.&rdquo;
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-ivory-50/75">
              A discreet, customer-first real estate brokerage and advisory consultancy serving
              residential and commercial clients across Ahmedabad, Gujarat.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Advisory
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ivory-50/80 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Property Categories
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_CATEGORIES.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ivory-50/80 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Compliance */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Advisory Office
            </h3>
            <div className="space-y-2.5 text-sm text-ivory-50/80">
              <p className="leading-relaxed text-ivory-50/90">{officeAddress}</p>
              <p>
                <span className="text-ivory-50/55">Phone: </span>
                {businessPhone ? (
                  <a href={`tel:${businessPhone}`} className="hover:text-gold-400">
                    {formatIndianPhone(businessPhone)}
                  </a>
                ) : (
                  <span className="italic text-ivory-50/60">To be updated by MG REALTY</span>
                )}
              </p>
              <p>
                <span className="text-ivory-50/55">Email: </span>
                {businessEmail ? (
                  <a href={`mailto:${businessEmail}`} className="hover:text-gold-400">
                    {businessEmail}
                  </a>
                ) : (
                  <span className="italic text-ivory-50/60">To be updated by MG REALTY</span>
                )}
              </p>
              <p className="pt-1 text-xs text-ivory-50/60">
                Private consultations by appointment · Mon – Sat, 10:00 AM – 7:00 PM IST
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col gap-4 border-t border-ivory-50/15 pt-8 text-xs text-ivory-50/65 lg:flex-row lg:items-center lg:justify-between">
          <p>&copy; {year} MG REALTY. All rights reserved. Gandhinagar, Gujarat.</p>
          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="transition-colors hover:text-gold-400">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
