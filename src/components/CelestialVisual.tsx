import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Volume2, VolumeX, Moon, Sun, Shield } from 'lucide-react';
import { PlanetSun, GRAHAS_ORBIT_DATA, GrahaOrbitConfig } from './PlanetVisuals';
import { RASHIS_DATA } from './RashiVisuals';
import { vedicAudio } from '../utils/vedicAudio';

// Deterministic Cosmic Deep Space Starfield (Static crisp points of light, zero CPU overhead)
const COSMIC_STARS = [
  { x: 15, y: 18, r: 1.2, o: 0.7 },
  { x: 28, y: 12, r: 0.8, o: 0.45 },
  { x: 42, y: 16, r: 1.5, o: 0.8 },
  { x: 58, y: 11, r: 0.9, o: 0.5 },
  { x: 74, y: 19, r: 1.3, o: 0.75 },
  { x: 88, y: 24, r: 1.0, o: 0.6 },
  { x: 12, y: 38, r: 1.4, o: 0.7 },
  { x: 22, y: 46, r: 0.7, o: 0.4 },
  { x: 82, y: 36, r: 1.6, o: 0.85 },
  { x: 91, y: 48, r: 0.9, o: 0.55 },
  { x: 14, y: 64, r: 1.1, o: 0.65 },
  { x: 25, y: 78, r: 1.5, o: 0.8 },
  { x: 78, y: 62, r: 0.8, o: 0.5 },
  { x: 89, y: 74, r: 1.3, o: 0.7 },
  { x: 36, y: 88, r: 1.0, o: 0.6 },
  { x: 50, y: 92, r: 1.4, o: 0.85 },
  { x: 68, y: 86, r: 0.9, o: 0.45 },
  { x: 20, y: 30, r: 0.6, o: 0.35 },
  { x: 80, y: 80, r: 0.7, o: 0.4 },
  { x: 30, y: 65, r: 1.2, o: 0.6 },
  { x: 70, y: 28, r: 1.1, o: 0.7 },
];

export const CelestialVisual: React.FC = () => {
  const [activeItem, setActiveItem] = useState<{
    title: string;
    sub: string;
    type: 'sun' | 'graha' | 'rashi' | 'om';
    extra?: string;
  } | null>(null);

  const [isVisible, setIsVisible] = useState(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const visualRef = useRef<HTMLDivElement>(null);

  // Performance: Pause CSS animations when component is out of viewport
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05, rootMargin: '50px' }
    );

    if (visualRef.current) {
      observer.observe(visualRef.current);
    }

    return () => {
      observer.disconnect();
      vedicAudio.stop();
    };
  }, []);

  const handleToggleAudio = async () => {
    if (isAudioPlaying) {
      vedicAudio.stop();
      setIsAudioPlaying(false);
    } else {
      setIsAudioPlaying(true);
      const started = await vedicAudio.playOmChant(() => {
        setIsAudioPlaying(false);
      });
      if (!started) {
        setIsAudioPlaying(false);
      }
    }
  };

  const playState = isVisible ? 'running' : 'paused';

  return (
    <div
      ref={visualRef}
      id="vedic-cosmos-hero-visual"
      className="relative w-full max-w-[min(94vw,520px)] sm:max-w-[min(80vw,580px)] md:max-w-[min(80vw,640px)] lg:max-w-[min(60vw,680px)] xl:max-w-[700px] aspect-square mx-auto flex items-center justify-center select-none"
    >
      {/* ==================================================== */}
      {/* OUTER VESSEL: DEEP SPACE CONTAINER WITH SOFT SHADOW  */}
      {/* ==================================================== */}
      <div className="absolute inset-1 sm:inset-2 md:inset-3 rounded-full bg-gradient-to-tr from-[#3B246B]/20 via-[#5B3FA8]/15 to-[#D8B45A]/20 blur-2xl pointer-events-none" />

      {/* Main Deep Space Circular Cosmic Arena */}
      <div
        id="deep-space-cosmos-arena"
        className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#D8B45A]/70 shadow-2xl shadow-[#3B246B]/30 flex items-center justify-center"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #1D1137 0%, #120A24 45%, #080414 85%, #04020A 100%)',
        }}
      >
        {/* ==================================================== */}
        {/* LAYER 1: DEEP-SPACE NEBULA & STARFIELD SVG           */}
        {/* ==================================================== */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 600 600"
          aria-hidden="true"
        >
          <defs>
            {/* Cosmic Amethyst & Golden Nebula Glows */}
            <radialGradient id="nebulaVioletGlow" cx="35%" cy="30%" r="55%">
              <stop offset="0%" stopColor="#5B3FA8" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#3B246B" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#120A24" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="nebulaGoldGlow" cx="65%" cy="70%" r="50%">
              <stop offset="0%" stopColor="#D8B45A" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#B88A2A" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#080414" stopOpacity="0" />
            </radialGradient>

            {/* Sunlight & Ray Gradients behind Swastika */}
            <radialGradient id="sunsetSolarCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0.85" />
              <stop offset="25%" stopColor="#F2D58A" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#E7C56A" stopOpacity="0.25" />
              <stop offset="80%" stopColor="#D8B45A" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#120A24" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="sunsetSunRayGrad" cx="50%" cy="50%" r="50%">
              <stop offset="15%" stopColor="#FFE8A8" stopOpacity="0.7" />
              <stop offset="45%" stopColor="#F2D58A" stopOpacity="0.38" />
              <stop offset="75%" stopColor="#D8B45A" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#120A24" stopOpacity="0" />
            </radialGradient>

            {/* Swastika Gold Gradient */}
            <linearGradient id="swastikaLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#D8B45A" stopOpacity="0.9" />
              <stop offset="80%" stopColor="#B88A2A" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#5B3FA8" stopOpacity="0.75" />
            </linearGradient>
          </defs>

          {/* 1. Deep Space Cosmic Nebulae */}
          <circle cx="210" cy="180" r="240" fill="url(#nebulaVioletGlow)" />
          <circle cx="390" cy="420" r="220" fill="url(#nebulaGoldGlow)" />

          {/* 2. Micro Starfield (Static crisp stars, 0% CPU) */}
          <g id="deep-space-stars">
            {COSMIC_STARS.map((star, idx) => (
              <circle
                key={idx}
                cx={(star.x * 600) / 100}
                cy={(star.y * 600) / 100}
                r={star.r}
                fill="#FAF8F3"
                opacity={star.o}
              />
            ))}
          </g>

          {/* ==================================================== */}
          {/* LAYER 2: WARM SUNSET SUNLIGHT & STATIONARY SWASTIKA  */}
          {/* ==================================================== */}
          {/* Warm Sunlight Core directly behind Swastika */}
          <circle
            cx="300"
            cy="300"
            r="190"
            fill="url(#sunsetSolarCore)"
            className="animate-sunset-sunlight motion-reduce:animate-none"
          />

          {/* 24 Soft Golden Radiating Sun Rays (Feathered via native gradient) */}
          <g
            id="sunset-golden-rays"
            className="animate-sunset-rays motion-reduce:animate-none"
          >
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i * 360) / 24;
              const rad = (angle * Math.PI) / 180;
              const isMajor = i % 2 === 0;
              const rayLen = isMajor ? 260 : 210;
              const halfSpread = isMajor ? 3.0 : 1.8;
              const leftAngle = ((angle - halfSpread) * Math.PI) / 180;
              const rightAngle = ((angle + halfSpread) * Math.PI) / 180;
              const innerRadius = 45;

              const x1 = 300 + innerRadius * Math.cos(leftAngle);
              const y1 = 300 + innerRadius * Math.sin(leftAngle);
              const x2 = 300 + rayLen * Math.cos(rad);
              const y2 = 300 + rayLen * Math.sin(rad);
              const x3 = 300 + innerRadius * Math.cos(rightAngle);
              const y3 = 300 + innerRadius * Math.sin(rightAngle);

              return (
                <path
                  key={i}
                  d={`M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} Z`}
                  fill="url(#sunsetSunRayGrad)"
                  opacity={isMajor ? 0.55 : 0.32}
                />
              );
            })}
          </g>

          {/* Large Subtle Stationary Hindu Swastika (卐) */}
          <g id="sacred-background-swastika" opacity="0.26">
            {/* Outer Subtle Light Contour */}
            <g
              stroke="#FFE8A8"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity="0.35"
            >
              <path d="M300 150 V450" />
              <path d="M300 150 H450" />
              <path d="M300 450 H150" />
              <path d="M150 300 H450" />
              <path d="M150 300 V150" />
              <path d="M450 300 V450" />
            </g>

            {/* Main Gold Swastika Geometry */}
            <g
              stroke="url(#swastikaLineGrad)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              <path d="M300 150 V450" />
              <path d="M300 150 H450" />
              <path d="M300 450 H150" />
              <path d="M150 300 H450" />
              <path d="M150 300 V150" />
              <path d="M450 300 V450" />

              {/* Auspicious Accents */}
              <circle cx="450" cy="150" r="3" fill="#D8B45A" stroke="none" />
              <circle cx="150" cy="450" r="3" fill="#D8B45A" stroke="none" />
              <circle cx="150" cy="150" r="3" fill="#D8B45A" stroke="none" />
              <circle cx="450" cy="450" r="3" fill="#D8B45A" stroke="none" />
            </g>

            {/* 4 Sacred Auspicious Quadrant Bindus (Dots) */}
            <circle cx="230" cy="230" r="6.5" fill="url(#swastikaLineGrad)" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="370" cy="230" r="6.5" fill="url(#swastikaLineGrad)" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="230" cy="370" r="6.5" fill="url(#swastikaLineGrad)" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="370" cy="370" r="6.5" fill="url(#swastikaLineGrad)" stroke="#FFFFFF" strokeWidth="1" />
          </g>

          {/* ==================================================== */}
          {/* LAYER 3: CONCENTRIC ORBIT TRACKS & ZODIAC COMPASS   */}
          {/* ==================================================== */}
          {/* 12 Rashi Outer Orbit Border Tracks */}
          <circle cx="300" cy="300" r="280" fill="none" stroke="#D8B45A" strokeWidth="1.2" opacity="0.65" />
          <circle cx="300" cy="300" r="255" fill="none" stroke="#D8B45A" strokeWidth="0.8" strokeDasharray="3 6" opacity="0.4" />
          <circle cx="300" cy="300" r="248" fill="none" stroke="#5B3FA8" strokeWidth="0.8" opacity="0.45" />

          {/* Individual Graha Concentric Orbit Guides */}
          {GRAHAS_ORBIT_DATA.map((planet) => {
            const rPx = (planet.radiusPct * 600) / 100;
            return (
              <circle
                key={`orbit-guide-${planet.id}`}
                cx="300"
                cy="300"
                r={rPx}
                fill="none"
                stroke="#D8B45A"
                strokeWidth="0.6"
                strokeDasharray="2 6"
                opacity="0.28"
              />
            );
          })}

          {/* 12 Radiant Zodiac division axes */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1={300 + 248 * Math.cos((deg * Math.PI) / 180)}
              y1={300 + 248 * Math.sin((deg * Math.PI) / 180)}
              x2={300 + 280 * Math.cos((deg * Math.PI) / 180)}
              y2={300 + 280 * Math.sin((deg * Math.PI) / 180)}
              stroke="#D8B45A"
              strokeWidth="0.75"
              opacity="0.4"
            />
          ))}
        </svg>

        {/* ==================================================== */}
        {/* RECURRING SHOOTING STAR / COMET                      */}
        {/* Desktop-only, pure GPU transforms, zero layout shift */}
        {/* ==================================================== */}
        <div
          id="cosmos-shooting-star-container"
          className="absolute -top-10 -left-10 pointer-events-none z-5 overflow-visible hidden md:block"
          aria-hidden="true"
        >
          <div
            style={{ animationPlayState: playState }}
            className="w-28 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D8B45A] to-[#FFFFFF] shadow-[0_0_8px_#D8B45A] relative animate-shooting-star motion-reduce:hidden"
          >
            {/* Bright Celestial Stardust Comet Head */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FFFFFF] shadow-[0_0_8px_#FFFFFF]" />
          </div>
        </div>

        {/* ==================================================== */}
        {/* LAYER 4: 12 RASHI OUTER WHEEL (Slow 240s Orbit)      */}
        {/* ==================================================== */}
        <div
          id="outer-12-rashi-orbit"
          style={{
            animationDuration: '240s',
            animationPlayState: playState,
          }}
          className="absolute inset-0 flex items-center justify-center animate-cosmic-orbit motion-reduce:animate-none pointer-events-none z-10"
        >
          {RASHIS_DATA.map((rashi, idx) => {
            const angle = (idx * 360) / 12;
            const rad = (angle * Math.PI) / 180;
            // Radius in percentage: 44.2% placed gracefully on outer cosmic rim
            const radiusPct = 44.2;
            const x = 50 + radiusPct * Math.cos(rad);
            const y = 50 + radiusPct * Math.sin(rad);
            const SvgIcon = rashi.SvgIcon;

            return (
              <div
                key={rashi.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                {/* Counter-rotate each Rashi item so symbol & text stay upright */}
                <div
                  style={{
                    animationDuration: '240s',
                    animationPlayState: playState,
                  }}
                  className="animate-cosmic-counter motion-reduce:animate-none flex flex-col items-center group cursor-pointer"
                  onMouseEnter={() =>
                    setActiveItem({
                      title: rashi.name,
                      sub: rashi.nameEn,
                      type: 'rashi',
                      extra: `राशि तत्व: ${rashi.element}`,
                    })
                  }
                  onMouseLeave={() => setActiveItem(null)}
                >
                  {/* Luxury Metallic Zodiac Icon Medallion */}
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-b from-[#2A1D4E] via-[#1A1035] to-[#0E0720] border border-[#D8B45A]/80 shadow-md shadow-[#D8B45A]/20 flex items-center justify-center text-[#D8B45A] group-hover:text-[#FFFFFF] group-hover:border-[#FFE8A8] group-hover:scale-120 group-hover:bg-[#5B3FA8] transition-all duration-300">
                    <SvgIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-4.5 md:h-4.5" />
                  </div>

                  {/* High-legibility Hindi Zodiac Badge */}
                  <span className="text-[7.5px] sm:text-[8.5px] md:text-[9.5px] font-bold text-[#F3EEE4] font-vedic mt-0.5 tracking-tight px-1 rounded-sm bg-[#120A24]/90 border border-[#D8B45A]/40 shadow-xs group-hover:text-[#D8B45A] group-hover:border-[#D8B45A] transition-colors whitespace-nowrap">
                    {rashi.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ==================================================== */}
        {/* LAYER 5: 8 GRAHA INDIVIDUAL ORBITS AROUND CENTRAL SUN*/}
        {/* ==================================================== */}
        {GRAHAS_ORBIT_DATA.map((planet) => {
          const PlanetComponent = planet.Component;
          const rad = (planet.startAngle * Math.PI) / 180;
          const x = 50 + planet.radiusPct * Math.cos(rad);
          const y = 50 + planet.radiusPct * Math.sin(rad);

          return (
            <div
              key={planet.id}
              style={{
                animationDuration: `${planet.period}s`,
                animationPlayState: playState,
              }}
              className="absolute inset-0 flex items-center justify-center animate-cosmic-orbit motion-reduce:animate-none pointer-events-none z-15"
            >
              {/* Position planet along its unique orbital radius */}
              <div
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                {/* Counter-rotate planet with matching period so 3D lighting, craters, Saturn rings & text remain upright */}
                <div
                  style={{
                    animationDuration: `${planet.period}s`,
                    animationPlayState: playState,
                  }}
                  className="animate-cosmic-counter motion-reduce:animate-none flex flex-col items-center group cursor-pointer"
                  onMouseEnter={() =>
                    setActiveItem({
                      title: planet.name,
                      sub: planet.nameEn,
                      type: 'graha',
                      extra: `ग्रह प्रभाव: ${planet.deity}`,
                    })
                  }
                  onMouseLeave={() => setActiveItem(null)}
                >
                  {/* Realistic 3D Planet Sphere */}
                  <div className="relative group-hover:scale-130 transition-transform duration-300 filter drop-shadow-md">
                    <PlanetComponent size={planet.size} />
                  </div>

                  {/* Graha Label */}
                  <span className="text-[7.5px] sm:text-[8.5px] md:text-[9.5px] font-bold text-[#F3EEE4] font-vedic mt-0.5 tracking-tight px-1 rounded-sm bg-[#120A24]/95 border border-[#D8B45A]/50 shadow-xs group-hover:text-[#D8B45A] group-hover:border-[#D8B45A] transition-colors whitespace-nowrap">
                    {planet.name}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* ==================================================== */}
        {/* LAYER 6: CENTER SURYA (SUN) & REFINED SACRED OM CORE */}
        {/* ==================================================== */}
        <div className="relative z-25 flex items-center justify-center">
          <button
            type="button"
            id="center-om-sun-core"
            onClick={handleToggleAudio}
            aria-label="Play Vedic Om Sound & Explore Cosmos"
            className={`relative rounded-full flex flex-col items-center justify-center text-center group cursor-pointer transition-all duration-700 ${
              isAudioPlaying ? 'scale-105' : 'hover:scale-105'
            }`}
            onMouseEnter={() =>
              setActiveItem({
                title: 'सूर्य (Surya) एवं प्रणव ॐ',
                sub: 'Central Sun & Sacred Om Sound',
                type: 'sun',
                extra: 'आत्मकारक एवं ब्रह्मांडीय ऊर्जा का केंद्र • Click to listen',
              })
            }
            onMouseLeave={() => setActiveItem(null)}
          >
            {/* Realistic 3D Central Sun */}
            <PlanetSun size={64} className="sm:scale-115 md:scale-125" />

            {/* Sacred Refined Golden ॐ (Om) Overlay directly at solar center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span
                className={`font-vedic text-xl sm:text-2xl md:text-3xl font-extrabold text-[#FAF8F3] drop-shadow-[0_2px_10px_rgba(66,11,0,0.9)] select-none transition-transform duration-500 ${
                  isAudioPlaying ? 'scale-115 text-[#FFE8A8]' : 'group-hover:scale-110'
                }`}
              >
                ॐ
              </span>

              {/* Miniature Center Label */}
              <span className="text-[6.5px] sm:text-[7.5px] font-extrabold font-cinzel text-[#FAF8F3] tracking-widest uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] leading-none mt-0.5">
                {isAudioPlaying ? 'MEDITATION' : 'VEDIC SUN'}
              </span>
            </div>
          </button>
        </div>

        {/* ==================================================== */}
        {/* LAYER 7: BOTTOM FLOATING INFO TOOLTIP CARD           */}
        {/* ==================================================== */}
        {activeItem && !isAudioPlaying && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-xl bg-[#0E0720]/95 backdrop-blur-md text-[#FAF8F3] border border-[#D8B45A] shadow-xl text-center pointer-events-none whitespace-nowrap animate-fade-in max-w-[90%]">
            <div className="text-xs font-bold text-[#D8B45A] font-vedic flex items-center justify-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#D8B45A]" />
              <span>{activeItem.title}</span>
              <span className="text-[10px] text-[#FAF8F3]/80 font-sans">({activeItem.sub})</span>
            </div>
            {activeItem.extra && (
              <div className="text-[10px] text-[#FAF8F3]/90 mt-0.5 font-medium">
                {activeItem.extra}
              </div>
            )}
          </div>
        )}

        {/* Audio Active Floating Indicator */}
        {isAudioPlaying && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1 rounded-full bg-[#120A24]/95 border border-[#D8B45A] shadow-lg flex items-center gap-2 text-xs font-vedic text-[#FFE8A8] pointer-events-none">
            <Volume2 className="w-3.5 h-3.5 text-[#FFD97D]" />
            <span>ॐ प्रणव ध्यान ध्वनि सक्रिय...</span>
          </div>
        )}
      </div>

      {/* ==================================================== */}
      {/* CORNER AUDIO TOGGLE BUTTON (ACCESSIBILITY & CONTROL) */}
      {/* ==================================================== */}
      <button
        type="button"
        id="cosmos-audio-toggle-btn"
        onClick={handleToggleAudio}
        aria-label={isAudioPlaying ? 'Stop Om Sound' : 'Play Om Chant'}
        className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 z-30 p-2.5 rounded-full bg-[#120A24]/90 hover:bg-[#1D1137] border border-[#D8B45A] text-[#D8B45A] shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer flex items-center justify-center"
        title={isAudioPlaying ? 'Stop Om Chant' : 'Listen to 136.1 Hz Vedic Om Chant'}
      >
        {isAudioPlaying ? (
          <VolumeX className="w-4 h-4 text-[#FFE8A8]" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#D8B45A]" />
        )}
      </button>
    </div>
  );
};
