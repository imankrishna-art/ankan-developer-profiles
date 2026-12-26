/**
 * Stylized animated SVG artwork for the xAI "Mars Crystal Rocket Video" highlight.
 */
export function MarsRocketVisual() {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#FFD700]/25 bg-[#0D0906]">
      <svg
        viewBox="0 0 800 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Illustration of a glowing crystal-powered rocket launching from Mars"
      >
        <defs>
          <radialGradient id="marsSkyGlow" cx="50%" cy="62%" r="60%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#8C3315" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0A0A0A" stopOpacity="1" />
          </radialGradient>
          <linearGradient id="marsSurface" x1="0" y1="300" x2="0" y2="450" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D2816" />
            <stop offset="50%" stopColor="#3B160D" />
            <stop offset="100%" stopColor="#0F0806" />
          </linearGradient>
          <linearGradient id="crystalBody" x1="365" y1="95" x2="435" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="38%" stopColor="#FFE875" />
            <stop offset="72%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#B88200" />
          </linearGradient>
          <linearGradient id="exhaustBeam" x1="400" y1="270" x2="400" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#FFD700" stopOpacity="0.8" />
            <stop offset="80%" stopColor="#FF7A18" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="planetHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="450" fill="url(#marsSkyGlow)" />

        {/* Subtle starfield */}
        <g fill="#FFFFFF" fillOpacity="0.65">
          <circle cx="88" cy="64" r="1.5" />
          <circle cx="164" cy="112" r="1.1" />
          <circle cx="240" cy="48" r="1.8" />
          <circle cx="318" cy="96" r="1.2" />
          <circle cx="515" cy="68" r="1.6" />
          <circle cx="602" cy="118" r="1.2" />
          <circle cx="680" cy="52" r="1.7" />
          <circle cx="725" cy="144" r="1.1" />
          <circle cx="122" cy="186" r="1.2" />
          <circle cx="645" cy="202" r="1.4" />
        </g>

        {/* Distant Mars moon */}
        <circle cx="642" cy="112" r="34" fill="#FFD700" fillOpacity="0.1" stroke="#FFD700" strokeOpacity="0.28" />
        <circle cx="634" cy="104" r="7" fill="#0A0A0A" fillOpacity="0.25" />

        {/* Launch halo */}
        <circle cx="400" cy="260" r="145" fill="url(#planetHalo)" className="animate-pulse-glow" />

        {/* Horizon ridges */}
        <path
          d="M0 328L95 292L192 316L298 282L400 310L512 276L622 308L718 288L800 318V450H0V328Z"
          fill="#2B110B"
        />
        <path
          d="M0 365C130 330 265 344 400 338C535 332 670 320 800 356V450H0V365Z"
          fill="url(#marsSurface)"
        />

        {/* Exhaust plume */}
        <path
          d="M376 268L424 268L478 424H322L376 268Z"
          fill="url(#exhaustBeam)"
          opacity="0.72"
        />
        <path
          d="M388 268L412 268L438 418H362L388 268Z"
          fill="url(#exhaustBeam)"
        />

        {/* Shockwave rings */}
        <ellipse cx="400" cy="360" rx="112" ry="18" stroke="#FFD700" strokeOpacity="0.45" strokeWidth="2" />
        <ellipse cx="400" cy="378" rx="168" ry="24" stroke="#FFD700" strokeOpacity="0.22" strokeWidth="1.5" />

        {/* Floating crystal rocket group */}
        <g className="animate-float-slow">
          {/* Side fins */}
          <path d="M368 222L332 276L368 258Z" fill="#B88200" stroke="#FFE875" strokeWidth="1.4" />
          <path d="M432 222L468 276L432 258Z" fill="#B88200" stroke="#FFE875" strokeWidth="1.4" />

          {/* Main faceted crystal fuselage */}
          <path
            d="M400 68L438 156L432 258L400 282L368 258L362 156L400 68Z"
            fill="url(#crystalBody)"
            stroke="#FFFFFF"
            strokeOpacity="0.75"
            strokeWidth="1.5"
          />
          {/* Inner prism facets */}
          <path d="M400 68L400 282" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.2" />
          <path d="M362 156L400 184L438 156" stroke="#0A0A0A" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M368 258L400 226L432 258" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />

          {/* Glowing core crystal */}
          <polygon
            points="400,138 416,174 400,210 384,174"
            fill="#FFFFFF"
            stroke="#FFD700"
            strokeWidth="2"
          />
        </g>

        {/* Mars foreground crystals */}
        <g stroke="#FFD700" strokeOpacity="0.45" strokeWidth="1">
          <polygon points="154,378 168,324 186,378" fill="#FFD700" fillOpacity="0.22" />
          <polygon points="180,382 192,346 206,382" fill="#FFFFFF" fillOpacity="0.14" />
          <polygon points="612,380 626,332 642,380" fill="#FFD700" fillOpacity="0.2" />
          <polygon points="638,386 654,344 668,386" fill="#FFFFFF" fillOpacity="0.12" />
        </g>
      </svg>

      {/* Subtle corner badge overlay */}
      <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#0A0A0A]/75 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFD700] backdrop-blur-md">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFD700]" />
        Concept Visual • Grok Imagine Video
      </div>
    </div>
  );
}
