import React, { useState, useEffect } from 'react';
import { NavLink, Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Compass,
  MessageSquare,
  BarChart3,
  Bookmark,
  Settings,
  ShieldAlert,
  PlusCircle,
  Menu,
  X,
  Home,
  LogIn,
  LogOut,
  HelpCircle,
  Lock,
  HeartHandshake,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import EchoLogo from '../common/EchoLogo';

export const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, identity, isAuthenticated, logout } = useAuth();

  // Primary navigation links
  const navLinks = [
    { to: '/feed', label: 'Feed', icon: Home },
    { to: '/discover', label: 'Serendipity', icon: Compass },
    { to: '/rooms', label: 'Rooms', icon: MessageSquare },
    { to: '/insights', label: 'Insights', icon: BarChart3 },
    { to: '/saved', label: 'Saved', icon: Bookmark },
  ];

  const secondaryLinks = [
    { to: '/settings', label: 'Identity & Settings', icon: Settings },
    ...(user?.role === 'admin' || user?.role === 'moderator'
      ? [{ to: '/admin', label: 'Moderation', icon: ShieldAlert }]
      : []),
  ];

  const resourceLinks = [
    { to: '/faq', label: 'FAQ', icon: HelpCircle },
    { to: '/privacy', label: 'Privacy Policy', icon: Lock },
    { to: '/safety', label: 'Safety Guidelines', icon: HeartHandshake },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle Escape key and background scroll lock when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const pseudonym = identity?.pseudonym || 'Guest Explorer';
  const initial = pseudonym.charAt(0).toUpperCase();
  const avatarColor = identity?.avatarColor || '#b4a0e5';

  return (
    <div className="min-h-screen bg-echo-bg text-echo-text flex flex-col md:flex-row antialiased selection:bg-echo-lavender/20 selection:text-echo-lavender">
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden md:flex md:w-64 shrink-0 flex-col border-r border-echo-border bg-echo-surface/60 backdrop-blur-md sticky top-0 h-screen p-5 justify-between z-30 select-none">
        <div className="space-y-6 overflow-y-auto pr-1">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 px-2 py-1 rounded-lg group focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/40"
          >
            <div className="w-8 h-8 rounded-lg bg-echo-lavender/15 border border-echo-lavender/30 flex items-center justify-center text-echo-lavender group-hover:bg-echo-lavender group-hover:text-echo-bg transition-all shrink-0">
              <EchoLogo className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="font-serif text-lg tracking-tight font-semibold text-echo-text group-hover:text-echo-lavender transition-colors block">
                EchoRoom
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-echo-subtle font-sans -mt-0.5">
                Empathy Platform
              </span>
            </div>
          </Link>

          {/* New Thought Action */}
          <div className="pt-1">
            <Link
              to="/create"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-echo-lavender text-echo-bg font-semibold text-sm hover:bg-echo-lavenderDark active:scale-[0.98] transition-all shadow-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/50"
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>Share Thought</span>
            </Link>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Primary navigation" className="space-y-1">
            <p className="px-2 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-echo-subtle">
              Discovery
            </p>
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/40 ${
                      isActive
                        ? 'bg-echo-card text-echo-lavender border border-echo-border/80 shadow-sm'
                        : 'text-echo-muted hover:text-echo-text hover:bg-echo-surface'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* System & Moderation */}
          <nav aria-label="Account and safety" className="space-y-1 pt-2 border-t border-echo-border/40">
            <p className="px-2 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-echo-subtle">
              Account &amp; Safety
            </p>
            {secondaryLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/40 ${
                      isActive
                        ? 'bg-echo-card text-echo-lavender border border-echo-border/80'
                        : 'text-echo-muted hover:text-echo-text hover:bg-echo-surface'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Identity Footer Capsule */}
        <div className="pt-4 border-t border-echo-border/50">
          <div className="p-2.5 rounded-xl bg-echo-card border border-echo-border/60 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-echo-bg text-xs font-bold shrink-0"
                style={{ backgroundColor: avatarColor }}
                aria-hidden="true"
              >
                {initial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-echo-text truncate">{pseudonym}</p>
                <p className="text-[10px] text-echo-subtle truncate">
                  {isAuthenticated ? (user?.role === 'admin' ? 'Administrator' : 'Anonymous Member') : 'Not Signed In'}
                </p>
              </div>
            </div>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                title="Log out"
                aria-label="Log out"
                className="text-echo-subtle hover:text-echo-rose p-2 rounded-md hover:bg-echo-hover transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/40"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ) : (
              <Link
                to="/login"
                title="Log in or Register"
                aria-label="Log in or Register"
                className="text-echo-subtle hover:text-echo-lavender p-2 rounded-md hover:bg-echo-hover transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/40"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* ================= MOBILE HEADER ================= */}
      <header className="md:hidden sticky top-0 z-40 bg-echo-surface/95 backdrop-blur-md border-b border-echo-border px-4 py-2.5 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="flex items-center gap-2 py-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/40"
        >
          <div className="w-8 h-8 rounded-lg bg-echo-lavender/15 border border-echo-lavender/30 flex items-center justify-center text-echo-lavender shrink-0">
            <EchoLogo className="w-4 h-4" />
          </div>
          <span className="font-serif text-base font-semibold text-echo-text">
            EchoRoom
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/create"
            className="p-2 rounded-lg bg-echo-lavender text-echo-bg hover:bg-echo-lavenderDark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/50"
            title="Share Thought"
            aria-label="Share Thought"
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg border border-echo-border text-echo-muted hover:text-echo-text hover:bg-echo-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-echo-lavender/40"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* ================= MOBILE DRAWER ================= */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden fixed inset-0 z-30 bg-echo-bg/95 backdrop-blur-xl pt-16 px-4 sm:px-6 pb-24 overflow-y-auto"
        >
          <div className="space-y-6 max-w-md mx-auto pt-2">
            <div className="p-3 rounded-xl bg-echo-card border border-echo-border flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-echo-bg font-bold text-sm shrink-0"
                style={{ backgroundColor: avatarColor }}
                aria-hidden="true"
              >
                {initial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-echo-text truncate">{pseudonym}</p>
                <p className="text-xs text-echo-subtle truncate">
                  {isAuthenticated ? (user?.role === 'admin' ? 'Administrator' : 'Anonymous Member') : 'Not Signed In'}
                </p>
              </div>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    closeMobileMenu();
                  }}
                  className="text-xs text-echo-rose hover:underline font-medium px-2 py-1 shrink-0"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="text-xs text-echo-lavender hover:underline font-medium px-2 py-1 shrink-0"
                >
                  Sign In
                </Link>
              )}
            </div>

            <nav aria-label="Mobile discovery navigation" className="space-y-1">
              <p className="text-xs uppercase tracking-wider text-echo-subtle font-medium px-2 pb-1">
                Navigation
              </p>
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-echo-card text-echo-lavender border border-echo-border'
                          : 'text-echo-muted hover:text-echo-text'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <nav aria-label="Mobile account navigation" className="space-y-1 pt-2 border-t border-echo-border/50">
              <p className="text-xs uppercase tracking-wider text-echo-subtle font-medium px-2 pb-1">
                Account &amp; Moderation
              </p>
              {secondaryLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-echo-card text-echo-lavender border border-echo-border'
                          : 'text-echo-muted hover:text-echo-text'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <nav aria-label="Mobile resources navigation" className="space-y-1 pt-2 border-t border-echo-border/50">
              <p className="text-xs uppercase tracking-wider text-echo-subtle font-medium px-2 pb-1">
                Trust &amp; Guidelines
              </p>
              {resourceLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-echo-card text-echo-lavender border border-echo-border'
                          : 'text-echo-muted hover:text-echo-text'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* ================= MAIN CONTENT + FOOTER COLUMN ================= */}
      <div className="flex-1 min-w-0 flex flex-col min-h-[calc(100vh-57px)] md:min-h-screen">
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full">
          <Outlet />
        </main>

        {/* ================= RESPONSIVE FOOTER ================= */}
        <footer className="border-t border-echo-border/60 bg-echo-surface/30 mt-10 pb-24 md:pb-8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              {/* Brand Summary */}
              <div className="space-y-2 max-w-xs">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-echo-text hover:text-echo-lavender transition-colors"
                >
                  <span className="w-6 h-6 rounded-md bg-echo-lavender/15 border border-echo-lavender/30 flex items-center justify-center text-echo-lavender shrink-0">
                    <EchoLogo className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-serif text-base font-semibold">EchoRoom</span>
                </Link>
                <p className="text-xs text-echo-muted leading-relaxed">
                  Anonymous thoughts. Real empathy. Meaningful connections.
                </p>
              </div>

              {/* Footer Navigation */}
              <nav
                aria-label="Footer navigation"
                className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2.5 text-xs"
              >
                <Link to="/" className="text-echo-muted hover:text-echo-lavender transition-colors">
                  Home
                </Link>
                <Link to="/feed" className="text-echo-muted hover:text-echo-lavender transition-colors">
                  Explore Thoughts
                </Link>
                <Link to="/rooms" className="text-echo-muted hover:text-echo-lavender transition-colors">
                  Discussion Rooms
                </Link>
                <Link to="/insights" className="text-echo-muted hover:text-echo-lavender transition-colors">
                  Community Insights
                </Link>
                <Link to="/faq" className="text-echo-muted hover:text-echo-lavender transition-colors">
                  FAQ
                </Link>
                <Link to="/privacy" className="text-echo-muted hover:text-echo-lavender transition-colors">
                  Privacy
                </Link>
                <Link to="/safety" className="text-echo-muted hover:text-echo-lavender transition-colors">
                  Safety Guidelines
                </Link>
                <a
                  href="https://github.com/LuciferAKJ/EchoRoom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-echo-muted hover:text-echo-lavender transition-colors inline-flex items-center gap-1"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </nav>
            </div>

            <div className="pt-4 border-t border-echo-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-echo-subtle">
              <p>© {new Date().getFullYear()} EchoRoom. All rights reserved.</p>
              <p>Peer-support community • Not an emergency or clinical service.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* ================= MOBILE BOTTOM BAR ================= */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-echo-surface/95 backdrop-blur-md border-t border-echo-border px-2 py-1.5 flex items-center justify-around"
      >
        {navLinks.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-0.5 py-1 px-2 min-w-0 rounded-lg text-[10px] transition-colors ${
                isActive ? 'text-echo-lavender font-medium' : 'text-echo-subtle hover:text-echo-muted'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
        <Link
          to="/create"
          className="flex flex-col items-center gap-0.5 py-1 px-2 text-echo-lavender text-[10px] font-medium"
        >
          <PlusCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>New</span>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;
