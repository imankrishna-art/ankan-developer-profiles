import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Code2,
  Copy,
  Cpu,
  Globe,
  Lock,
  Mail,
  Rocket,
  Share2,
  Sparkles,
  User,
} from 'lucide-react';
import { BRAND, PROFILES, type DeveloperProfile } from '../data/profiles';
import { PlatformIcon } from '../components/PlatformIcon';
import { MarsRocketVisual } from '../components/MarsRocketVisual';
import { useToast } from '../components/Toast';

interface ProfilePageProps {
  profile: DeveloperProfile;
}

export function ProfilePage({ profile }: ProfilePageProps) {
  const { showToast } = useToast();

  useEffect(() => {
    document.title = profile.pageTitle;
  }, [profile.pageTitle]);

  const otherProfiles = PROFILES.filter((item) => item.id !== profile.id);
  const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '');
  const shareableUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${basePrefix}${profile.route}`
      : `${basePrefix}${profile.route}`;

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      {/* Top Action Bar */}
      <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="btn-glass inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4 text-[#FFD700]" />
          Back to Home
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText(shareableUrl, 'Profile link')}
            className="btn-glass inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs"
          >
            <Share2 className="h-3.5 w-3.5 text-[#FFD700]" />
            Copy Link ({profile.route})
          </button>
          <a
            href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
              `Inquiry — ${profile.pageTitle}`
            )}`}
            className="btn-gold inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm"
          >
            <Mail className="h-4 w-4" />
            Contact
          </a>
        </div>
      </div>

      {/* Hero Profile Panel */}
      <section className="glass-panel animate-fade-up stagger-1 mt-6 rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FFD700]/40 bg-[#FFD700]/10 shadow-[0_0_24px_rgba(255,215,0,0.18)]">
                <PlatformIcon id={profile.id} className="h-8 w-8" />
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#FFD700]/[0.09] px-3.5 py-1.5 font-mono text-xs font-medium text-[#FFD700]">
                <Lock className="h-3.5 w-3.5" />
                {profile.badge}
              </span>
            </div>

            <h1 className="gold-text-gradient mt-6 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {profile.roleTitle}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-white/75 sm:text-lg">
              {profile.heroSummary}
            </p>

            {/* Focus Pills */}
            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFD700]/85">
                Core Focus
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {profile.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/90 transition hover:border-[#FFD700]/45 hover:text-[#FFD700]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Structured Profile Metadata Card */}
          <div className="w-full shrink-0 rounded-2xl border border-white/10 bg-[#0A0A0A]/65 p-5 backdrop-blur-md lg:w-80">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFD700]">
              Profile Details
            </p>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-white/45">Developer</dt>
                  <dd className="font-semibold text-white">{BRAND.name}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-white/45">
                    Organization
                  </dt>
                  <dd className="font-semibold text-white">{BRAND.organization}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" />
                <div className="min-w-0">
                  <dt className="text-[11px] uppercase tracking-wider text-white/45">
                    {profile.platformLabel}
                  </dt>
                  <dd className="truncate font-mono text-xs text-[#FFD700]">
                    {profile.platformUrl}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" />
                <div className="min-w-0">
                  <dt className="text-[11px] uppercase tracking-wider text-white/45">Email</dt>
                  <dd className="flex items-center gap-2">
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="truncate font-mono text-xs text-white/90 transition hover:text-[#FFD700]"
                    >
                      {BRAND.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(BRAND.email, 'Email')}
                      className="rounded p-1 text-white/50 transition hover:bg-white/10 hover:text-[#FFD700]"
                      aria-label="Copy email address"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="mt-12" aria-labelledby="skills-heading">
        <div className="mb-6 flex items-center gap-2.5">
          <Cpu className="h-5 w-5 text-[#FFD700]" />
          <h2 id="skills-heading" className="font-display text-2xl font-bold text-white">
            Core Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.skills.map((skill, index) => (
            <article
              key={skill.name}
              className={`glass-card animate-fade-up stagger-${index + 1} rounded-2xl p-5`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFD700]/30 bg-[#FFD700]/[0.09] font-mono text-xs font-bold text-[#FFD700]">
                0{index + 1}
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">{skill.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{skill.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Special Project Highlight (used by xAI page) */}
      {profile.highlight && (
        <section className="mt-12" aria-labelledby="highlight-heading">
          <div className="mb-6 flex items-center gap-2.5">
            <Rocket className="h-5 w-5 text-[#FFD700]" />
            <h2 id="highlight-heading" className="font-display text-2xl font-bold text-white">
              Project Highlight
            </h2>
          </div>

          <article className="glass-panel animate-fade-up stagger-2 overflow-hidden rounded-3xl border border-[#FFD700]/30 p-5 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <MarsRocketVisual />

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD700]/35 bg-[#FFD700]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFD700]">
                  <Sparkles className="h-3 w-3" />
                  {profile.highlight.subtitle}
                </span>

                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  {profile.highlight.title}
                </h3>

                <div className="mt-5 rounded-2xl border border-white/10 bg-[#0A0A0A]/80 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFD700]">
                      Prompt
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(profile.highlight!.prompt, 'Prompt')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/75 transition hover:border-[#FFD700]/50 hover:text-[#FFD700]"
                    >
                      <Copy className="h-3 w-3" />
                      Copy Prompt
                    </button>
                  </div>
                  <p className="mt-2.5 font-mono text-sm leading-relaxed text-white sm:text-base">
                    “{profile.highlight.prompt}”
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {profile.highlight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#FFD700]/20 bg-[#FFD700]/[0.06] px-2.5 py-1 text-xs font-medium text-[#FFD700]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Projects Section */}
      {profile.projects && profile.projects.length > 0 && (
        <section className="mt-12" aria-labelledby="projects-heading">
          <div className="mb-6 flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-[#FFD700]" />
            <h2 id="projects-heading" className="font-display text-2xl font-bold text-white">
              Featured Projects
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
              profile.projects.length >= 3 ? 'lg:grid-cols-3' : ''
            }`}
          >
            {profile.projects.map((project, index) => (
              <article
                key={project.name}
                className={`glass-card animate-fade-up stagger-${(index % 4) + 1} flex h-full flex-col justify-between rounded-2xl p-6`}
              >
                <div>
                  <span className="inline-flex rounded-full border border-[#FFD700]/30 bg-[#FFD700]/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FFD700]">
                    {project.tag}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {project.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-white/45">
                  {BRAND.organization}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Contact CTA + Back to Home */}
      <section className="glass-panel mt-12 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFD700]">
              {BRAND.tagline}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              Interested in collaborating with {BRAND.name}?
            </h2>
            <p className="mt-1.5 text-sm text-white/65">
              Reach out directly at{' '}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-mono text-[#FFD700] underline-offset-4 hover:underline"
              >
                {BRAND.email}
              </a>
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={`mailto:${BRAND.email}`}
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm"
            >
              <Mail className="h-4 w-4" />
              Contact via Email
            </a>
            <Link
              to="/"
              className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
            >
              <ArrowLeft className="h-4 w-4 text-[#FFD700]" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Switch to Other Profiles */}
      <section className="mt-12" aria-labelledby="other-profiles-heading">
        <h2
          id="other-profiles-heading"
          className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-white/55"
        >
          Explore Other Developer Profiles
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {otherProfiles.map((item) => (
            <Link
              key={item.id}
              to={item.route}
              className="glass-card group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <PlatformIcon id={item.id} className="h-5 w-5 shrink-0" />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-white group-hover:text-[#FFD700]">
                    {item.shortName}
                  </p>
                  <p className="font-mono text-[11px] text-white/45">{item.route}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFD700]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
