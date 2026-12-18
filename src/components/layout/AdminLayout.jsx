import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Inbox,
  CalendarClock,
  ArrowLeft,
  Menu,
  LogOut,
} from 'lucide-react';
import BrandLogo from '@/components/brand/BrandLogo';
import Drawer from '@/components/ui/Drawer';
import { useAuth } from '@/context/AuthContext';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin', end: true, icon: LayoutDashboard },
  { label: 'All Properties', to: '/admin/properties', end: true, icon: Building2 },
  { label: 'Add Property', to: '/admin/properties/new', end: true, icon: PlusCircle },
  { label: 'Enquiries & Connect', to: '/admin/enquiries', end: false, icon: Inbox },
  { label: 'Site Visits', to: '/admin/visits', end: false, icon: CalendarClock },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { adminUser, logoutAdmin } = useAuth();

  const NavItems = ({ onSelect }) => (
    <nav aria-label="Admin Navigation" className="space-y-1">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onSelect}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-sm px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.13em] transition-colors ${
                isActive
                  ? 'bg-gold-400 text-navy-900'
                  : 'text-ivory-50/80 hover:bg-navy-800 hover:text-ivory-50'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-ivory-50">
      {/* Desktop Navy Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-navy-800 bg-navy-900 p-6 text-ivory-50 lg:flex">
        <div className="space-y-8">
          <Link to="/" aria-label="Return to MG REALTY public site">
            <BrandLogo tone="light" size="sm" />
          </Link>
          <div>
            <p className="mb-3 px-3 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Admin Panel
            </p>
            <NavItems />
          </div>
        </div>

        <div className="space-y-3 border-t border-ivory-50/15 pt-5">
          <div className="px-2">
            <p className="text-xs font-semibold text-ivory-50 truncate">{adminUser?.email}</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-gold-400">
              Single Administrator
            </p>
          </div>
          <Link
            to="/properties"
            className="flex items-center gap-2 rounded-sm px-2 py-1.5 text-xs text-ivory-50/75 hover:text-gold-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View Public Listings
          </Link>
          <button
            type="button"
            onClick={logoutAdmin}
            className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs text-ivory-50/75 hover:text-gold-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-2 border-b border-ivory-200 bg-white px-4 sm:px-5 lg:px-8">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-sm p-2 text-navy-900 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="truncate font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy-900">
              <span className="sm:hidden">MG REALTY Admin</span>
              <span className="hidden sm:inline">MG REALTY · Admin Control Panel</span>
            </span>
          </div>
          <Link
            to="/admin/properties/new"
            className="shrink-0 rounded-sm bg-navy-900 px-3 sm:px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory-50 hover:bg-navy-800"
          >
            + Add <span className="hidden sm:inline">Property</span>
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>

      <Drawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} title="Admin Menu">
        <div className="space-y-6 rounded-sm bg-navy-900 p-4 text-ivory-50">
          <NavItems onSelect={() => setSidebarOpen(false)} />

          <div className="space-y-2.5 border-t border-ivory-50/15 pt-4">
            <p className="truncate px-2 text-xs font-semibold text-ivory-50">{adminUser?.email}</p>
            <Link
              to="/properties"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-2 rounded-sm px-2 py-2 text-xs text-ivory-50/80 hover:text-gold-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Public Listings
            </Link>
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                logoutAdmin();
              }}
              className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-xs text-ivory-50/80 hover:text-gold-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
