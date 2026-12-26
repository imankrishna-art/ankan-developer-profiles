import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND, PROFILES } from '../data/profiles';

export function NotFoundPage() {
  useEffect(() => {
    document.title = `Page Not Found - ${BRAND.name}`;
  }, []);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold tracking-[0.2em] text-[#FFD700]">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
        Profile Route Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
        The link you visited doesn&apos;t match one of the developer profile pages. Jump straight to
        one below or head back home.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {PROFILES.map((profile) => (
          <Link
            key={profile.id}
            to={profile.route}
            className="btn-glass rounded-xl px-3.5 py-2 font-mono text-xs"
          >
            {profile.route}
          </Link>
        ))}
      </div>

      <Link to="/" className="btn-gold mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm">
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
