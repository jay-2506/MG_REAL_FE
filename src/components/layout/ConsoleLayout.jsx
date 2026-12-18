import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  CalendarClock,
  Inbox,
  ScrollText,
  ArrowLeft,
  Menu,
  LogOut,
} from 'lucide-react';
import BrandLogo from '@/components/brand/BrandLogo';
import Drawer from '@/components/ui/Drawer';
import { useAuth } from '@/context/AuthContext';

const CONSOLE_NAV = [
  { label: 'Overview', to: '/console', end: true, icon: LayoutDashboard },
  { label: 'Properties', to: '/console/properties', icon: Building2 },
  { label: 'Leads & CRM', to: '/console/leads', icon: Inbox },
  { label: 'Site Visits', to: '/console/visits', icon: CalendarClock },
  { label: 'Users & Brokers', to: '/console/users', icon: Users, adminOnly: true },
  { label: 'Audit Logs', to: '/console/audit-logs', icon: ScrollText, adminOnly: true },
];

export default function ConsoleLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const isAdmin = ['admin', 'super_admin'].includes(user?.role);

  const visibleLinks = CONSOLE_NAV.filter((item) => !item.adminOnly || isAdmin);

  const NavItems = ({ onSelect }) => (
    <nav aria-label="Console Navigation" className="space-y-1">
      {visibleLinks.map((item) => {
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
              Advisory Console
            </p>
            <NavItems />
          </div>
        </div>

        <div className="space-y-3 border-t border-ivory-50/15 pt-5">
          <div className="px-2">
            <p className="text-xs font-semibold text-ivory-50">{user?.fullName}</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-gold-400">{user?.role}</p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-sm px-2 py-1.5 text-xs text-ivory-50/75 hover:text-gold-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Public Website
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs text-ivory-50/75 hover:text-gold-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-ivory-200 bg-white px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open console menu"
              className="rounded-sm p-1.5 text-navy-900 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy-900">
              MG REALTY · Internal Brokerage Workspace
            </span>
          </div>
          <Link
            to="/console/properties/new"
            className="rounded-sm bg-navy-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 hover:bg-navy-800"
          >
            + Add Listing
          </Link>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Drawer */}
      <Drawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} title="Console Menu">
        <div className="rounded-sm bg-navy-900 p-4 text-ivory-50">
          <NavItems onSelect={() => setSidebarOpen(false)} />
        </div>
      </Drawer>
    </div>
  );
}
