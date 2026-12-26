import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, Menu, X } from 'lucide-react';
import { BRAND, PROFILES } from '../data/profiles';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu and scroll to top on every route navigation
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0A0A0A] text-white">
      {/* Ambient Obsidian + Gold background layers */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-grid-pattern absolute inset-0" />
        <div className="absolute -top-44 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[#FFD700]/[0.09] blur-[130px]" />
        <div className="absolute -bottom-52 right-[-10%] h-[460px] w-[540px] rounded-full bg-[#FFD700]/[0.05] blur-[140px]" />
      </div>

      {/* Sticky Glassmorphism Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0A0A0A]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            aria-label="ANKAN BERA Home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFD700]/45 bg-[#FFD700]/10 font-display text-sm font-bold text-[#FFD700] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-[#0A0A0A]">
              AB
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
                {BRAND.name}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#FFD700]/85">
                {BRAND.organization}
              </span>
            </div>
          </Link>

          {/* Desktop Route Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Developer profiles">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'border border-[#FFD700]/45 bg-[#FFD700]/12 text-[#FFD700]'
                    : 'border border-transparent text-white/70 hover:bg-white/[0.05] hover:text-white'
                }`
              }
            >
              Home
            </NavLink>
            {PROFILES.map((profile) => (
              <NavLink
                key={profile.id}
                to={profile.route}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'border border-[#FFD700]/45 bg-[#FFD700]/12 text-[#FFD700]'
                      : 'border border-transparent text-white/70 hover:bg-white/[0.05] hover:text-white'
                  }`
                }
              >
                {profile.shortName}
              </NavLink>
            ))}
          </nav>

          {/* Right action + mobile toggle */}
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${BRAND.email}`}
              className="btn-glass hidden items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#FFD700]" />
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-[#FFD700]/50 hover:text-[#FFD700] lg:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Dropdown Menu */}
        {menuOpen && (
          <nav
            className="border-t border-white/[0.08] bg-[#0A0A0A]/95 px-4 pb-5 pt-3 backdrop-blur-2xl lg:hidden"
            aria-label="Mobile developer profiles"
          >
            <div className="grid grid-cols-1 gap-1.5">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'border border-[#FFD700]/45 bg-[#FFD700]/12 text-[#FFD700]'
                      : 'border border-white/[0.06] bg-white/[0.02] text-white/80 hover:border-[#FFD700]/30 hover:text-white'
                  }`
                }
              >
                <span>Home — All Profiles</span>
                <span className="font-mono text-xs opacity-60">/</span>
              </NavLink>
              {PROFILES.map((profile) => (
                <NavLink
                  key={profile.id}
                  to={profile.route}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border border-[#FFD700]/45 bg-[#FFD700]/12 text-[#FFD700]'
                        : 'border border-white/[0.06] bg-white/[0.02] text-white/80 hover:border-[#FFD700]/30 hover:text-white'
                    }`
                  }
                >
                  <span>{profile.roleTitle}</span>
                  <span className="font-mono text-xs opacity-60">{profile.route}</span>
                </NavLink>
              ))}
              <a
                href={`mailto:${BRAND.email}`}
                className="btn-gold mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm"
              >
                <Mail className="h-4 w-4" />
                {BRAND.email}
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Main Page Content */}
      <main className="relative z-10 flex-1">{children}</main>

      {/* Footer on every page */}
      <footer className="relative z-10 mt-16 border-t border-white/[0.08] bg-[#0A0A0A]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-white">{BRAND.footer}</p>
            <p className="mt-1 font-mono text-xs tracking-[0.14em] text-[#FFD700]/80">
              {BRAND.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-white/60">
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-[#FFD700]"
            >
              <Mail className="h-3.5 w-3.5 text-[#FFD700]" />
              {BRAND.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
