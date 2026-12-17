import React from 'react';

// =================================================================
// CINEMATIC 3D-STYLE ASTRONOMY & VEDIC GRAHA PLANET VISUALS
// =================================================================

/**
 * 1. SURYA (Sun) - Realistic 3D Glowing Star
 * Features: Multi-layered solar corona, plasma granulation, solar flares,
 * limb darkening, and radiant warm solar atmosphere.
 */
export const PlanetSun: React.FC<{ size?: number; className?: string }> = ({
  size = 54,
  className = '',
}) => (
  <div
    style={{ width: size, height: size }}
    className={`relative rounded-full shrink-0 select-none flex items-center justify-center ${className}`}
  >
    {/* Outer Solar Atmosphere & Radiant Flare Corona - static smooth glow, zero repaint */}
    <div className="absolute -inset-3 sm:-inset-4 rounded-full bg-radial from-[#FFA000]/60 via-[#FF5722]/35 to-transparent blur-md pointer-events-none" />
    <div className="absolute -inset-1.5 rounded-full bg-[#FFD54F]/40 blur-xs pointer-events-none" />

    {/* Realistic 3D Sun Sphere SVG */}
    <svg viewBox="0 0 120 120" className="w-full h-full rounded-full drop-shadow-[0_0_16px_rgba(255,160,0,0.8)] relative z-10">
      <defs>
        {/* Photosphere 3D Radial Gradient */}
        <radialGradient id="sun3DPhotosphere" cx="38%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFFFA" />
          <stop offset="15%" stopColor="#FFF9C4" />
          <stop offset="35%" stopColor="#FFE082" />
          <stop offset="60%" stopColor="#FFB300" />
          <stop offset="82%" stopColor="#F57C00" />
          <stop offset="96%" stopColor="#D84315" />
          <stop offset="100%" stopColor="#BF360C" />
        </radialGradient>

        {/* Solar Flare Corona Glow */}
        <radialGradient id="sunCoronaAura" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="#FFA000" stopOpacity="0.8" />
          <stop offset="85%" stopColor="#FF6D00" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FF3D00" stopOpacity="0" />
        </radialGradient>

        <filter id="solarPlasmaGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Corona Flare Ring */}
      <circle cx="60" cy="60" r="58" fill="url(#sunCoronaAura)" />

      {/* Photosphere 3D Body */}
      <circle cx="60" cy="60" r="52" fill="url(#sun3DPhotosphere)" />

      {/* Convective Granulation Cells & Solar Prominence Swirls */}
      <g filter="url(#solarPlasmaGlow)" opacity="0.65">
        <path
          d="M30 45 Q48 30 75 42 Q92 52 82 78 Q62 92 40 82 Q25 68 30 45 Z"
          fill="#FFE57F"
          opacity="0.4"
        />
        <circle cx="78" cy="48" r="16" fill="#FF8F00" opacity="0.35" />
        <circle cx="42" cy="72" r="12" fill="#E65100" opacity="0.4" />
        <circle cx="54" cy="38" r="10" fill="#FFFDE7" opacity="0.75" />
        <circle cx="68" cy="74" r="8" fill="#FFF8E1" opacity="0.6" />
      </g>

      {/* Sunspots (Magnetic active regions) */}
      <g opacity="0.55">
        <circle cx="48" cy="56" r="3.2" fill="#871800" />
        <circle cx="47.5" cy="55.5" r="1.8" fill="#420B00" />
        <circle cx="72" cy="64" r="2.5" fill="#871800" />
        <circle cx="71.5" cy="63.5" r="1.4" fill="#420B00" />
      </g>

      {/* 3D Limb Darkening Rim */}
      <circle cx="60" cy="60" r="52" fill="none" stroke="#BF360C" strokeWidth="3" opacity="0.8" />
    </svg>
  </div>
);

/**
 * 2. CHANDRA (Moon) - Realistic 3D Lunar Satellite
 * Features: Maria basalt plains, crater rims, terminator shading, pearlescent glow.
 */
export const PlanetMoon: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <div
    style={{ width: size, height: size }}
    className="relative rounded-full shrink-0 select-none flex items-center justify-center"
  >
    {/* Ethereal Lunar Ambient Halo */}
    <div className="absolute -inset-1.5 rounded-full bg-[#E0E7FF]/25 blur-xs pointer-events-none" />

    <svg viewBox="0 0 100 100" className="w-full h-full rounded-full drop-shadow-[0_2px_8px_rgba(226,232,240,0.5)] relative z-10">
      <defs>
        <radialGradient id="moon3DGrad" cx="28%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="25%" stopColor="#F1F5F9" />
          <stop offset="55%" stopColor="#CBD5E1" />
          <stop offset="80%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#1E293B" />
        </radialGradient>
      </defs>

      {/* Moon Body Sphere */}
      <circle cx="50" cy="50" r="48" fill="url(#moon3DGrad)" />

      {/* Basalt Lunar Maria (Dark Plains) */}
      <g opacity="0.55">
        {/* Oceanus Procellarum & Mare Imbrium */}
        <path d="M22 34 Q38 24 54 36 Q42 58 26 50 Z" fill="#475569" filter="blur(1px)" />
        {/* Mare Tranquillitatis & Serenitatis */}
        <path d="M48 48 Q68 42 76 62 Q60 78 44 68 Z" fill="#334155" filter="blur(1px)" />
        <path d="M58 26 Q72 28 68 40 Q54 36 58 26 Z" fill="#475569" filter="blur(0.8px)" />
      </g>

      {/* Tycho & Copernicus Impact Craters with bright ejecta rays */}
      <g>
        {/* Tycho crater near south pole */}
        <circle cx="48" cy="78" r="5" fill="#334155" opacity="0.45" />
        <circle cx="47" cy="77" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />
        {/* Copernicus crater */}
        <circle cx="34" cy="40" r="6" fill="#334155" opacity="0.4" />
        <circle cx="33" cy="39" r="5.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.75" />
        {/* Kepler crater */}
        <circle cx="65" cy="65" r="7" fill="#334155" opacity="0.4" />
        <circle cx="64" cy="64" r="6.5" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
      </g>

      {/* 3D Terminator Spherical Shadow */}
      <path
        d="M50 2 A48 48 0 0 1 98 50 A48 48 0 0 1 50 98 A48 48 0 0 0 50 2 Z"
        fill="#0F172A"
        opacity="0.35"
      />
    </svg>
  </div>
);

/**
 * 3. BUDHA (Mercury) - Realistic 3D Cratered Rocky Planet
 * Features: Heavy cratering, Caloris Basin wrinkles, metallic slate sheen.
 */
export const PlanetMercury: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <div
    style={{ width: size, height: size }}
    className="relative rounded-full shrink-0 select-none flex items-center justify-center"
  >
    <div className="absolute -inset-1 rounded-full bg-[#94A3B8]/20 blur-xs pointer-events-none" />

    <svg viewBox="0 0 100 100" className="w-full h-full rounded-full drop-shadow-md relative z-10">
      <defs>
        <radialGradient id="mercury3DGrad" cx="28%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="30%" stopColor="#94A3B8" />
          <stop offset="65%" stopColor="#475569" />
          <stop offset="90%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
      </defs>

      <circle cx="50" cy="50" r="48" fill="url(#mercury3DGrad)" />

      {/* Dense Craters & Wrinkle Ridges */}
      <g opacity="0.5">
        <circle cx="38" cy="34" r="9" fill="#0F172A" />
        <circle cx="37" cy="33" r="8.5" fill="none" stroke="#F1F5F9" strokeWidth="1" opacity="0.7" />

        <circle cx="68" cy="56" r="7.5" fill="#0F172A" />
        <circle cx="67" cy="55" r="7" fill="none" stroke="#F1F5F9" strokeWidth="0.9" opacity="0.6" />

        <circle cx="36" cy="68" r="5" fill="#0F172A" />
        <circle cx="56" cy="22" r="4.5" fill="#0F172A" />
        <path d="M22 46 Q44 58 66 42" stroke="#334155" strokeWidth="1.8" fill="none" />
      </g>

      {/* 3D Dark Limb Shadow */}
      <path
        d="M50 2 A48 48 0 0 1 98 50 A48 48 0 0 1 50 98 A48 48 0 0 0 50 2 Z"
        fill="#020617"
        opacity="0.38"
      />
    </svg>
  </div>
);

/**
 * 4. SHUKRA (Venus) - Realistic 3D Veiled Atmosphere Planet
 * Features: Amber sulfuric cloud swirls, thick atmospheric glow, luminous limb.
 */
export const PlanetVenus: React.FC<{ size?: number }> = ({ size = 25 }) => (
  <div
    style={{ width: size, height: size }}
    className="relative rounded-full shrink-0 select-none flex items-center justify-center"
  >
    {/* Thick Venusian Golden Atmospheric Glow */}
    <div className="absolute -inset-2 rounded-full bg-radial from-[#FDE68A]/45 via-[#F59E0B]/25 to-transparent blur-xs pointer-events-none" />

    <svg viewBox="0 0 100 100" className="w-full h-full rounded-full drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)] relative z-10">
      <defs>
        <radialGradient id="venus3DGrad" cx="28%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="25%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="85%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>
      </defs>

      <circle cx="50" cy="50" r="48" fill="url(#venus3DGrad)" />

      {/* Sulfuric Acid Atmospheric Swirl Waves */}
      <g opacity="0.45">
        <path d="M4 38 Q48 18 96 34 Q84 56 8 46 Z" fill="#D97706" filter="blur(1.5px)" />
        <path d="M8 66 Q52 48 96 62 Q78 78 12 72 Z" fill="#92400E" filter="blur(1.5px)" />
        <path d="M18 24 Q50 12 82 20" stroke="#FFFBEB" strokeWidth="4" fill="none" filter="blur(1.2px)" />
      </g>

      {/* 3D Atmospheric Limb */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="#FEF08A" strokeWidth="1.8" opacity="0.65" />
    </svg>
  </div>
);

/**
 * 5. MANGALA (Mars) - Realistic 3D Red Planet
 * Features: Polar ice caps, Valles Marineris canyon, iron-oxide terrain, atmospheric rim.
 */
export const PlanetMars: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <div
    style={{ width: size, height: size }}
    className="relative rounded-full shrink-0 select-none flex items-center justify-center"
  >
    {/* Mars Rusty Red Atmospheric Glow */}
    <div className="absolute -inset-1.5 rounded-full bg-radial from-[#EF4444]/35 via-[#B91C1C]/20 to-transparent blur-xs pointer-events-none" />

    <svg viewBox="0 0 100 100" className="w-full h-full rounded-full drop-shadow-[0_2px_8px_rgba(239,68,68,0.45)] relative z-10">
      <defs>
        <radialGradient id="mars3DGrad" cx="28%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FECACA" />
          <stop offset="25%" stopColor="#F87171" />
          <stop offset="55%" stopColor="#DC2626" />
          <stop offset="85%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#450A0A" />
        </radialGradient>
      </defs>

      <circle cx="50" cy="50" r="48" fill="url(#mars3DGrad)" />

      {/* North Polar Ice Cap (Frozen CO2 & Water Ice) */}
      <ellipse cx="50" cy="8" rx="15" ry="4.5" fill="#FFFFFF" opacity="0.9" filter="blur(0.4px)" />

      {/* Dark Basaltic Highlands & Valles Marineris */}
      <g opacity="0.55">
        <path d="M18 46 Q38 34 62 48 Q82 38 86 56 Q56 66 18 46 Z" fill="#450A0A" filter="blur(1.2px)" />
        <path d="M28 66 Q48 62 68 72 Q58 82 34 78 Z" fill="#7F1D1D" filter="blur(1px)" />
        {/* Olympus Mons Volcano */}
        <circle cx="34" cy="34" r="4.5" fill="#7F1D1D" />
        <circle cx="34" cy="34" r="1.8" fill="#450A0A" />
      </g>

      {/* 3D Dust Limb */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="#FCA5A5" strokeWidth="1.5" opacity="0.45" />
    </svg>
  </div>
);

/**
 * 6. GURU (Jupiter) - Realistic 3D Gas Giant
 * Features: Alternating turbulent cloud belts, Great Red Spot storm, equatorial ripples.
 */
export const PlanetJupiter: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <div
    style={{ width: size, height: size }}
    className="relative rounded-full shrink-0 select-none flex items-center justify-center"
  >
    {/* Giant Planet Gravitational Ambient Halo */}
    <div className="absolute -inset-2 rounded-full bg-radial from-[#F59E0B]/30 via-[#D97706]/15 to-transparent blur-xs pointer-events-none" />

    <svg viewBox="0 0 100 100" className="w-full h-full rounded-full drop-shadow-[0_2px_10px_rgba(217,119,6,0.5)] relative z-10">
      <defs>
        <radialGradient id="jupiter3DGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="25%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="85%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </radialGradient>
      </defs>

      <circle cx="50" cy="50" r="48" fill="url(#jupiter3DGrad)" />

      {/* Atmospheric Cloud Belts and Zones */}
      <g opacity="0.65">
        <rect x="2" y="18" width="96" height="6" fill="#78350F" filter="blur(0.8px)" />
        <rect x="2" y="30" width="96" height="9" fill="#B45309" filter="blur(1px)" />
        <rect x="2" y="44" width="96" height="5" fill="#FEF3C7" opacity="0.85" filter="blur(0.8px)" />
        <rect x="2" y="54" width="96" height="12" fill="#92400E" filter="blur(1.2px)" />
        <rect x="2" y="72" width="96" height="8" fill="#78350F" filter="blur(1px)" />
      </g>

      {/* The Great Red Spot (Anticyclonic Storm) */}
      <g transform="translate(62, 60)">
        <ellipse cx="0" cy="0" rx="10" ry="6" fill="#DC2626" opacity="0.9" />
        <ellipse cx="0" cy="0" rx="6" ry="3.5" fill="#991B1B" />
        <circle cx="0" cy="0" r="1.5" fill="#FEF2F2" opacity="0.8" />
      </g>

      {/* 3D Gas Sphere Rim */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="#FDE68A" strokeWidth="1.5" opacity="0.4" />
    </svg>
  </div>
);

/**
 * 7. SHANI (Saturn) - Realistic 3D Gas Giant with Perspective Rings
 * Features:
 *   - Perspective elliptical rings tilted at ~24°
 *   - Cassini division gap and high-res concentric ring texture
 *   - Back half rendered behind planet, front half rendered in front
 *   - Realistic shadow cast across ring and sphere
 */
export const PlanetSaturn: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <div
    style={{ width: size * 1.45, height: size * 1.15 }}
    className="relative shrink-0 select-none flex items-center justify-center"
  >
    {/* Soft Golden Ring Glow */}
    <div className="absolute -inset-1 rounded-full bg-radial from-[#FDE047]/20 to-transparent blur-xs pointer-events-none" />

    <svg viewBox="0 0 160 110" className="w-full h-full relative z-10 overflow-visible drop-shadow-[0_2px_10px_rgba(202,138,4,0.45)]">
      <defs>
        {/* Saturn Body 3D Radial Gradient */}
        <radialGradient id="saturn3DBody" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="28%" stopColor="#FDE047" />
          <stop offset="58%" stopColor="#CA8A04" />
          <stop offset="88%" stopColor="#854D0E" />
          <stop offset="100%" stopColor="#422006" />
        </radialGradient>

        {/* Ring Gradients with realistic Cassini Division & Shading */}
        <linearGradient id="saturnRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A16207" stopOpacity="0.75" />
          <stop offset="20%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="44%" stopColor="#EAB308" stopOpacity="0.85" />
          {/* Cassini Division Gap */}
          <stop offset="47%" stopColor="#2E1B07" stopOpacity="0.3" />
          <stop offset="52%" stopColor="#2E1B07" stopOpacity="0.3" />
          {/* Inner B-Ring */}
          <stop offset="55%" stopColor="#CA8A04" stopOpacity="0.9" />
          <stop offset="78%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="92%" stopColor="#A16207" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#713F12" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* ==================================================== */}
      {/* 1. BACK HALF OF SATURN'S RINGS (Behind planet body)  */}
      {/* ==================================================== */}
      <g transform="rotate(-24 80 55)">
        {/* Broad Outer Ring A & B */}
        <ellipse
          cx="80"
          cy="55"
          rx="70"
          ry="17.5"
          fill="none"
          stroke="url(#saturnRingGrad)"
          strokeWidth="13"
          strokeDasharray="220"
          strokeDashoffset="110"
          opacity="0.85"
        />
        {/* Cassini Division Cutout */}
        <ellipse
          cx="80"
          cy="55"
          rx="68"
          ry="17"
          fill="none"
          stroke="#160F2E"
          strokeWidth="1.2"
          strokeDasharray="214"
          strokeDashoffset="107"
          opacity="0.6"
        />
      </g>

      {/* ==================================================== */}
      {/* 2. SATURN PLANET 3D BODY                             */}
      {/* ==================================================== */}
      <circle cx="80" cy="55" r="30" fill="url(#saturn3DBody)" />

      {/* Atmospheric Cloud Stripes */}
      <g opacity="0.45">
        <path d="M52 46 Q80 49 108 46" stroke="#713F12" strokeWidth="3" fill="none" />
        <path d="M51 55 Q80 58 109 55" stroke="#FEF9C3" strokeWidth="2.5" fill="none" />
        <path d="M53 64 Q80 67 107 64" stroke="#854D0E" strokeWidth="3.5" fill="none" />
      </g>

      {/* Shadow cast across planet by the ring */}
      <ellipse
        cx="80"
        cy="55"
        rx="30"
        ry="7"
        fill="#2E1B07"
        opacity="0.25"
        transform="rotate(-24 80 55)"
      />

      {/* ==================================================== */}
      {/* 3. FRONT HALF OF SATURN'S RINGS (In front of planet) */}
      {/* ==================================================== */}
      <g transform="rotate(-24 80 55)">
        {/* Broad Front Ring Arc */}
        <ellipse
          cx="80"
          cy="55"
          rx="70"
          ry="17.5"
          fill="none"
          stroke="url(#saturnRingGrad)"
          strokeWidth="13"
          strokeDasharray="220"
          strokeDashoffset="0"
          opacity="0.95"
        />
        {/* Cassini Division Front Gap */}
        <ellipse
          cx="80"
          cy="55"
          rx="68"
          ry="17"
          fill="none"
          stroke="#160F2E"
          strokeWidth="1.2"
          strokeDasharray="214"
          strokeDashoffset="0"
          opacity="0.6"
        />
        {/* Inner Crepe Ring C Fine Line */}
        <ellipse
          cx="80"
          cy="55"
          rx="58"
          ry="14.5"
          fill="none"
          stroke="#FEF08A"
          strokeWidth="1.2"
          strokeDasharray="182"
          strokeDashoffset="0"
          opacity="0.75"
        />
      </g>
    </svg>
  </div>
);

/**
 * 8. RAHU (North Node) - Realistic 3D Eclipse Occultation Sphere
 * Features: Indigo cosmic shadow, diamond ring corona flash, gravitational vortex.
 */
export const PlanetRahu: React.FC<{ size?: number }> = ({ size = 25 }) => (
  <div
    style={{ width: size, height: size }}
    className="relative rounded-full shrink-0 select-none flex items-center justify-center"
  >
    {/* Dark Cosmic Shadow / Solar Eclipse Halo */}
    <div className="absolute -inset-2 rounded-full bg-radial from-[#312E81]/60 via-[#4C1D95]/40 to-transparent blur-md animate-pulse pointer-events-none" />

    <svg viewBox="0 0 100 100" className="w-full h-full rounded-full drop-shadow-[0_0_10px_rgba(192,132,252,0.6)] relative z-10">
      <defs>
        <radialGradient id="rahu3DGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="35%" stopColor="#1E1B4B" />
          <stop offset="75%" stopColor="#0B0818" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <linearGradient id="eclipseDiamondRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#C084FC" />
          <stop offset="70%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
      </defs>

      {/* Occultation Sphere Body */}
      <circle cx="50" cy="50" r="48" fill="url(#rahu3DGrad)" />

      {/* Solar Eclipse Corona Diamond Ring */}
      <path
        d="M20 20 A44 44 0 0 1 80 20"
        fill="none"
        stroke="url(#eclipseDiamondRim)"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.95"
        filter="drop-shadow(0 0 4px #C084FC)"
      />

      {/* Node Energy Vortex */}
      <path d="M30 50 Q50 30 70 50 T30 50" fill="none" stroke="#6366F1" strokeWidth="1" opacity="0.4" />
      <path d="M50 25 Q75 50 50 75" fill="none" stroke="#A855F7" strokeWidth="1" opacity="0.35" />

      {/* Diamond Sparkle at Eclipse Crest */}
      <polygon points="50,14 53,19 58,20 53,21 50,26 47,21 42,20 47,19" fill="#FFFFFF" />
    </svg>
  </div>
);

/**
 * 9. KETU (South Node) - Realistic 3D Comet Nucleus & Ion Tail
 * Features: Luminescent nucleus, teal/gold celestial plasma tail, solar wind filaments.
 */
export const PlanetKetu: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <div
    style={{ width: size, height: size }}
    className="relative rounded-full shrink-0 select-none flex items-center justify-center"
  >
    {/* Glowing Comet Tail & Celestial Plasma Halo */}
    <div className="absolute -inset-2 rounded-full bg-radial from-[#0D9488]/40 via-[#F59E0B]/30 to-transparent blur-md animate-pulse pointer-events-none" />

    <svg viewBox="0 0 100 100" className="w-full h-full rounded-full drop-shadow-[0_0_10px_rgba(20,184,166,0.6)] relative z-10">
      <defs>
        <radialGradient id="ketu3DCore" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="25%" stopColor="#CCFBF1" />
          <stop offset="55%" stopColor="#14B8A6" />
          <stop offset="85%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#134E4A" />
        </radialGradient>
        <linearGradient id="cometIonTail" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#14B8A6" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Flaming Celestial Comet Tail Streams */}
      <path
        d="M20 80 Q40 50 65 35 T85 15 Q60 45 35 60 Z"
        fill="url(#cometIonTail)"
        opacity="0.85"
        filter="blur(1.2px)"
      />
      <path
        d="M15 70 Q35 45 75 25 Q50 60 25 75 Z"
        fill="#FDE047"
        opacity="0.55"
        filter="blur(0.8px)"
      />

      {/* Nucleus Core Sphere */}
      <circle cx="50" cy="50" r="32" fill="url(#ketu3DCore)" />

      {/* Ion Tail filaments */}
      <path d="M40 60 Q25 75 10 90" stroke="#5EEAD4" strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M50 62 Q40 80 30 95" stroke="#FDE047" strokeWidth="1.5" fill="none" opacity="0.6" />

      {/* Luminescent starlight center */}
      <circle cx="45" cy="45" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
    </svg>
  </div>
);

// Map of Orbiting Grahas with individual radii, start angles, and distinct slow orbital speeds
export interface GrahaOrbitConfig {
  id: string;
  name: string;
  nameEn: string;
  Component: React.FC<{ size?: number }>;
  deity: string;
  size: number;
  radiusPct: number; // Distance from center in percentage (0–50%)
  period: number; // Orbital period in seconds
  startAngle: number; // Starting angle in degrees (0–360)
}

export const GRAHAS_ORBIT_DATA: GrahaOrbitConfig[] = [
  {
    id: 'mercury',
    name: 'बुध',
    nameEn: 'Mercury (Budh)',
    Component: PlanetMercury,
    deity: 'बुद्धि व वाणी कारक',
    size: 21,
    radiusPct: 18.5,
    period: 120,
    startAngle: 25,
  },
  {
    id: 'venus',
    name: 'शुक्र',
    nameEn: 'Venus (Shukra)',
    Component: PlanetVenus,
    deity: 'वैभव, प्रेम व कला कारक',
    size: 24,
    radiusPct: 22.5,
    period: 145,
    startAngle: 155,
  },
  {
    id: 'moon',
    name: 'चन्द्र',
    nameEn: 'Moon (Chandra)',
    Component: PlanetMoon,
    deity: 'मनोकारक व शांति',
    size: 25,
    radiusPct: 26.5,
    period: 170,
    startAngle: 275,
  },
  {
    id: 'mars',
    name: 'मंगल',
    nameEn: 'Mars (Mangal)',
    Component: PlanetMars,
    deity: 'ऊर्जा व पराक्रम कारक',
    size: 23,
    radiusPct: 30.5,
    period: 195,
    startAngle: 85,
  },
  {
    id: 'jupiter',
    name: 'बृहस्पति',
    nameEn: 'Jupiter (Guru)',
    Component: PlanetJupiter,
    deity: 'ज्ञान, धर्म व समृद्धि कारक',
    size: 31,
    radiusPct: 34.5,
    period: 225,
    startAngle: 330,
  },
  {
    id: 'saturn',
    name: 'शनि',
    nameEn: 'Saturn (Shani)',
    Component: PlanetSaturn,
    deity: 'कर्म, न्याय व अनुशासन कारक',
    size: 37,
    radiusPct: 39.0,
    period: 255,
    startAngle: 205,
  },
  {
    id: 'rahu',
    name: 'राहु',
    nameEn: 'Rahu (North Node)',
    Component: PlanetRahu,
    deity: 'माया, युक्ति व शोध',
    size: 24,
    radiusPct: 42.8,
    period: 290,
    startAngle: 115,
  },
  {
    id: 'ketu',
    name: 'केतु',
    nameEn: 'Ketu (South Node)',
    Component: PlanetKetu,
    deity: 'मोक्ष, वैराग्य व अंतर्दृष्टि',
    size: 25,
    radiusPct: 42.8,
    period: 290,
    startAngle: 295, // 180° opposite to Rahu node
  },
];

// Re-export original GRAHAS_DATA array for backwards-compatibility
export const GRAHAS_DATA = [
  { id: 'sun', name: 'सूर्य', nameEn: 'Sun (Surya)', Component: PlanetSun, deity: 'आत्मकारक', size: 54 },
  ...GRAHAS_ORBIT_DATA,
];
