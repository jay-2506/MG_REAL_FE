import { NavLink, Outlet } from 'react-router-dom';
import { User, Heart, MessageSquare, Calendar } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useAuth } from '@/context/AuthContext';

const ACCOUNT_NAV = [
  { label: 'Profile & Preferences', to: '/account/profile', icon: User },
  { label: 'Saved Properties', to: '/account/favorites', icon: Heart },
  { label: 'My Enquiries', to: '/account/enquiries', icon: MessageSquare },
  { label: 'Site Visits', to: '/account/visits', icon: Calendar },
];

export default function AccountLayout() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-ivory-50">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="container-luxury">
          <div className="mb-10 border-b border-ivory-200 pb-6">
            <p className="eyebrow-light">Client Concierge</p>
            <h1 className="mt-2 font-display text-h2 font-medium text-navy-900">
              Welcome, {user?.fullName || 'Client'}
            </h1>
            <p className="mt-1 text-sm text-charcoal-600">
              Manage your shortlisted residences, advisory enquiries, and private site visits.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <nav
                aria-label="Client Concierge Navigation"
                className="flex flex-row gap-1.5 overflow-x-auto rounded-sm border border-ivory-200 bg-white p-2 lg:flex-col lg:p-3"
              >
                {ACCOUNT_NAV.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `flex shrink-0 items-center gap-2.5 rounded-sm px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-navy-900 text-ivory-50'
                            : 'text-charcoal-700 hover:bg-ivory-50 hover:text-navy-900'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </aside>

            <section className="lg:col-span-9">
              <Outlet />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
