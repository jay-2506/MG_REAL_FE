import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Heart, User, LogOut } from 'lucide-react';
import BrandLogo from '@/components/brand/BrandLogo';
import Button from '@/components/ui/Button';
import Drawer from '@/components/ui/Drawer';
import { PRIMARY_NAV_LINKS } from '@/data/navigation';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useAuth } from '@/context/AuthContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useLocale } from '@/context/LocaleContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollY = useScrollPosition();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { favoriteIds } = useFavorites();
  const { t } = useLocale();

  const isHomeHero = location.pathname === '/';
  const isTransparent = isHomeHero && scrollY < 56;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-400 ease-luxury ${
        isTransparent
          ? 'bg-navy-950/30 backdrop-blur-[2px] border-b border-ivory-50/10'
          : 'bg-ivory-50/95 backdrop-blur-md border-b border-ivory-200 shadow-subtle'
      }`}
    >
      <div className="container-luxury flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="MG REALTY Home" className="shrink-0">
          <BrandLogo tone={isTransparent ? 'light' : 'dark'} size="md" />
        </Link>

        {/* Primary Desktop Links */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
          {PRIMARY_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-sans text-[13px] font-semibold uppercase tracking-[0.15em] transition-colors duration-300 ${
                  isTransparent
                    ? isActive
                      ? 'text-gold-400'
                      : 'text-ivory-50/90 hover:text-gold-400'
                    : isActive
                      ? 'text-gold-700'
                      : 'text-navy-900/80 hover:text-navy-900'
                }`
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/account/favorites"
            aria-label={`Saved properties (${favoriteIds.length})`}
            className={`relative rounded-sm p-2 transition-colors ${
              isTransparent
                ? 'text-ivory-50/90 hover:text-gold-400'
                : 'text-navy-900/80 hover:text-navy-900'
            }`}
          >
            <Heart className="h-4 w-4" strokeWidth={1.6} />
            {favoriteIds.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-bold text-navy-900">
                {favoriteIds.length}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/account/profile"
                title={user?.email}
                className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isTransparent
                    ? 'text-ivory-50 hover:text-gold-400'
                    : 'text-navy-900 hover:text-gold-700'
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span className="max-w-[110px] truncate">{user?.fullName || t('nav.account')}</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                aria-label="Sign out"
                title="Sign out"
                className={`rounded-sm p-2 transition-colors ${
                  isTransparent
                    ? 'text-ivory-50/75 hover:text-ivory-50'
                    : 'text-charcoal-600 hover:text-navy-900'
                }`}
              >
                <LogOut className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className={`px-2 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                isTransparent
                  ? 'text-ivory-50/90 hover:text-gold-400'
                  : 'text-navy-900 hover:text-gold-700'
              }`}
            >
              {t('nav.signIn')}
            </Link>
          )}

          <Button
            variant={isTransparent ? 'outline-light' : 'primary'}
            size="sm"
            onClick={() => navigate('/contact?intent=consultation')}
          >
            {t('nav.scheduleConsultation')}
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/account/favorites"
            aria-label="Saved properties"
            className={`relative p-2 ${isTransparent ? 'text-ivory-50' : 'text-navy-900'}`}
          >
            <Heart className="h-5 w-5" strokeWidth={1.5} />
            {favoriteIds.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-bold text-navy-900">
                {favoriteIds.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`rounded-sm p-2 ${isTransparent ? 'text-ivory-50' : 'text-navy-900'}`}
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} title="MG REALTY">
        <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
          {PRIMARY_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 font-sans text-sm font-semibold uppercase tracking-[0.14em] ${
                  isActive ? 'bg-ivory-100 text-navy-900' : 'text-charcoal-800 hover:bg-ivory-50'
                }`
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="my-6 hairline-divider" />

        <div className="space-y-3">
          {isAuthenticated ? (
            <>
              <div className="rounded-sm bg-ivory-50 px-3 py-2 text-xs text-charcoal-700">
                Signed in as <strong className="text-navy-900">{user?.fullName}</strong>
              </div>
              <Link
                to="/account/profile"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-sm border border-ivory-200 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900"
              >
                <User className="h-4 w-4" />
                Client Concierge
              </Link>
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
              >
                Sign Out
              </Button>
            </>
          ) : (
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => {
                setMobileOpen(false);
                navigate('/login');
              }}
            >
              Sign In / Client Concierge
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            className="w-full"
            onClick={() => {
              setMobileOpen(false);
              navigate('/contact?intent=consultation');
            }}
          >
            Schedule a Consultation
          </Button>
        </div>
      </Drawer>
    </header>
  );
}
