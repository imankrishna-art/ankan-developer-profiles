import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers, Mail, Sparkles } from 'lucide-react';
import { BRAND, PROFILES } from '../data/profiles';
import { PlatformIcon } from '../components/PlatformIcon';
import { useToast } from '../components/Toast';

export function HomePage() {
  const { showToast } = useToast();

  useEffect(() => {
    document.title = BRAND.homeTitle;
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      showToast(`Copied ${BRAND.email}`);
    } catch {
      showToast(`Email: ${BRAND.email}`);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      {/* Hero Section */}
      <section className="animate-fade-up mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#FFD700]/[0.08] px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#FFD700] backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{BRAND.tagline}</span>
        </div>

        <h1 className="gold-text-gradient mt-6 font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[4.15rem] lg:leading-[1.06]">
          {BRAND.name}
        </h1>

        <p className="mt-4 font-display text-lg font-semibold tracking-wide text-white/95 sm:text-2xl">
          {BRAND.heroSubtitle}
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
          {BRAND.heroDescription}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#developer-profiles"
            className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm sm:w-auto"
          >
            <Layers className="h-4 w-4" />
            Explore 5 Profiles
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="btn-glass inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium sm:w-auto"
          >
            <Mail className="h-4 w-4 text-[#FFD700]" />
            Contact {BRAND.email}
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-white/50">
          <button
            type="button"
            onClick={copyEmail}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono transition hover:border-[#FFD700]/40 hover:text-[#FFD700]"
          >
            Copy Email: {BRAND.email}
          </button>
          <span className="hidden h-1 w-1 rounded-full bg-[#FFD700]/50 sm:inline-block" />
          <span className="font-mono text-[#FFD700]/80">5 Dedicated Shareable Routes</span>
        </div>
      </section>

      {/* 5 Separate Profile Cards */}
      <section id="developer-profiles" className="mt-16 sm:mt-20" aria-labelledby="profiles-heading">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD700]">
              Developer Ecosystem
            </p>
            <h2 id="profiles-heading" className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              Separate AI Developer Profiles
            </h2>
          </div>
          <p className="text-sm text-white/55">
            Select any card to open its dedicated profile page and unique link.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILES.map((profile, index) => (
            <Link
              key={profile.id}
              to={profile.route}
              className={`glass-card animate-fade-up stagger-${index + 1} group flex h-full flex-col justify-between rounded-2xl p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFD700]/30 bg-[#FFD700]/[0.08] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#FFD700]/70 group-hover:bg-[#FFD700]/15">
                    <PlatformIcon id={profile.id} className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/65 transition group-hover:border-[#FFD700]/40 group-hover:text-[#FFD700]">
                    {profile.route}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-[#FFD700]">
                  {profile.roleTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{profile.cardSummary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {profile.focus.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/75"
                    >
                      {item}
                    </span>
                  ))}
                  {profile.focus.length > 3 && (
                    <span className="rounded-lg border border-[#FFD700]/20 bg-[#FFD700]/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#FFD700]">
                      +{profile.focus.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="truncate font-mono text-[11px] text-white/45">
                  {profile.platformUrl}
                </span>
                <span className="ml-3 shrink-0 text-xs font-semibold text-[#FFD700] transition-transform duration-300 group-hover:translate-x-0.5">
                  Open Profile →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Brand Card */}
      <section className="glass-panel mt-14 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD700]">
              {BRAND.organization}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              {BRAND.tagline}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">
              Every developer platform above has its own dedicated route ready for sharing directly
              on resumes, portfolios, and social links.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFILES.map((profile) => (
              <Link
                key={profile.id}
                to={profile.route}
                className="btn-glass rounded-lg px-3 py-1.5 font-mono text-xs"
              >
                {profile.route}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
