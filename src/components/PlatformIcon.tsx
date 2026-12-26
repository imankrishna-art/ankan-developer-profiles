import type { ProfileId } from '../data/profiles';

interface PlatformIconProps {
  id: ProfileId;
  className?: string;
}

/**
 * Custom geometric brand emblems styled in the Obsidian + Gold (#FFD700) theme.
 */
export function PlatformIcon({ id, className = 'h-6 w-6' }: PlatformIconProps) {
  switch (id) {
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 18.2L7.7 4.4C7.85 3.55 9 3.38 9.4 4.14L12 9.1L14.95 5.45C15.5 4.78 16.58 5.02 16.78 5.86L19 18.2L12.5 21.8C12.19 21.97 11.81 21.97 11.5 21.8L5.5 18.2Z"
            stroke="#FFD700"
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="rgba(255, 215, 0, 0.14)"
          />
          <path
            d="M5.8 18L12 9.1L18.4 17.9"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'aistudio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12.6 7.8 16.2 11.4 21.5 12C16.2 12.6 12.6 16.2 12 21.5C11.4 16.2 7.8 12.6 2.5 12C7.8 11.4 11.4 7.8 12 2.5Z"
            stroke="#FFD700"
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="rgba(255, 215, 0, 0.16)"
          />
          <circle cx="18.2" cy="5.8" r="1.4" fill="#FFFFFF" fillOpacity="0.9" />
        </svg>
      );

    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,2.6 20.1,7.3 20.1,16.7 12,21.4 3.9,16.7 3.9,7.3"
            stroke="#FFD700"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="rgba(255, 215, 0, 0.12)"
          />
          <polygon
            points="12,6.8 16.5,9.4 16.5,14.6 12,17.2 7.5,14.6 7.5,9.4"
            stroke="#FFFFFF"
            strokeOpacity="0.75"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.8" fill="#FFD700" />
        </svg>
      );

    case 'xai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 4.5L19.5 19.5"
            stroke="#FFD700"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M19.5 4.5L13.4 10.6M10.6 13.4L4.5 19.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#0A0A0A" stroke="#FFD700" strokeWidth="1.5" />
        </svg>
      );

    case 'deepseek':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="#FFD700"
            strokeWidth="1.6"
            fill="rgba(255, 215, 0, 0.11)"
          />
          <path
            d="M6.5 13.5C8.2 9.5 11.4 7.8 16.8 8.2C15.9 12.8 12.6 15.8 7.5 15.8"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14.2" cy="10.4" r="1.3" fill="#FFD700" />
        </svg>
      );
  }
}
