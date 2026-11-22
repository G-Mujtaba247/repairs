import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { ChevronRight, LayoutDashboard, LogIn, LogOut, Menu, Wrench, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { brand } from '../data/siteContent';
import ThemeToggle from './ui/ThemeToggle';

const NAV_LINKS = [
  { to: '/', label: 'Home', exact: true },
  { to: '/find-technician', label: 'Find Technicians' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const { isLoggedIn, isTechnician, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dashboardPath = isTechnician ? '/technician-dashboard' : '/customer-dashboard';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary/10 text-primary'
        : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground focus:absolute focus:left-4 focus:top-4 focus:z-[9999] focus:not-sr-only"
      >
        Skip to content
      </a>

      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-border/50 transition-colors ${
          scrolled ? 'bg-background/95 shadow-sm backdrop-blur-md' : 'bg-background/90 backdrop-blur-sm'
        }`}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2"
            aria-label={`${brand.name} — go to homepage`}
          >
            <span className="rounded-lg bg-primary p-1.5 text-primary-foreground transition-colors group-hover:bg-primary/90">
              <Wrench className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight text-foreground">{brand.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ to, label, exact }) => (
              <li key={to}>
                <NavLink to={to} end={exact} className={linkClass}>{label}</NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            {isLoggedIn ? (
              <>
                <Link to={dashboardPath} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground">
                  <LayoutDashboard size={16} aria-hidden="true" />
                  Dashboard
                </Link>
                <button type="button" onClick={handleLogout} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground">
                  <LogOut size={16} aria-hidden="true" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/auth" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground">
                  <LogIn size={16} aria-hidden="true" />
                  Sign in
                </Link>
                <Link to="/find-technician" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                  Find a Technician
                  <ChevronRight size={16} aria-hidden="true" />
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(value => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-accent"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {open && (
          <nav
            id="mobile-menu"
            className="space-y-1 border-t border-border bg-background/95 px-4 pb-4 pt-2 backdrop-blur-md md:hidden"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map(({ to, label, exact }) => (
              <NavLink key={to} to={to} end={exact} className={linkClass}>{label}</NavLink>
            ))}
            <div className="mt-3 space-y-1 border-t border-border pt-3">
              {isLoggedIn ? (
                <>
                  <p className="px-3 py-1 text-sm text-muted-foreground">
                    Signed in as <span className="font-semibold text-foreground">{user?.name}</span>
                  </p>
                  <Link to={dashboardPath} className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
                    <LayoutDashboard size={16} aria-hidden="true" />
                    Dashboard
                  </Link>
                  <button type="button" onClick={handleLogout} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-destructive hover:bg-destructive/10">
                    <LogOut size={16} aria-hidden="true" />
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/auth" className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
                    <LogIn size={16} aria-hidden="true" />
                    Sign in
                  </Link>
                  <Link to="/find-technician" className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                    Find a Technician
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </header>
    </>
  );
};

export default Navbar;
