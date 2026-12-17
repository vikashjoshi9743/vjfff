import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Home, ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  isActive?: boolean;
}

export interface PageBannerProps {
  id?: string;
  image?: string;
  images?: string[];
  rotationIntervalMs?: number;
  badge?: string;
  title: string;
  subtitle: string;
  englishTitle?: string;
  description?: string;
  objectPosition?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  id = 'page-hd-banner',
  image,
  images,
  rotationIntervalMs = 5000,
  badge,
  title,
  subtitle,
  englishTitle,
  description,
  objectPosition = 'center center',
  breadcrumbs,
  children,
}) => {
  // Normalize image list: prioritize array `images`, fall back to single `image`
  const bannerList: string[] = React.useMemo(() => {
    if (images && images.length > 0) return images;
    if (image) return [image];
    return [];
  }, [image, images]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // 5-second automatic smooth rotation
  useEffect(() => {
    if (bannerList.length <= 1 || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerList.length);
    }, rotationIntervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [bannerList.length, rotationIntervalMs, prefersReducedMotion]);

  // Keep index within bounds if image list changes
  useEffect(() => {
    if (currentIndex >= bannerList.length) {
      setCurrentIndex(0);
    }
  }, [bannerList.length, currentIndex]);

  return (
    <section
      id={id}
      className="relative w-full overflow-hidden bg-[#241B2F] border-b border-[#D8B45A]/35 text-[#FAF8F3] shadow-md selection:bg-[#D8B45A]/30 selection:text-[#FAF8F3]"
      aria-label={title}
    >
      {/* 1. Full-Width & Full-Height Visual Background with Smooth 5-Second Crossfade */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden bg-[#241B2F]">
        {bannerList.map((imgSrc, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={imgSrc || idx}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-1' : 'opacity-0 z-0'
              }`}
              style={{
                transitionProperty: 'opacity',
                transitionDuration: '1000ms',
                transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <img
                src={imgSrc}
                alt={`${title} Celestial Astrology Banner ${idx + 1}`}
                width={1200}
                height={670}
                className={`w-full h-full object-cover brightness-[1.06] contrast-[1.05] saturate-[1.12] transition-transform duration-1000 ease-out ${
                  isActive && !prefersReducedMotion ? 'scale-105' : 'scale-100'
                }`}
                style={{
                  objectPosition: objectPosition || 'center center',
                }}
                referrerPolicy="no-referrer"
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : undefined}
                decoding={idx === 0 ? 'sync' : 'async'}
              />
            </div>
          );
        })}

        {/* 2. Warm Golden Sunlight & Celestial Horizon Glows (Illuminating the entire canvas) */}
        {/* Soft Golden Sunlight from Upper Right / Celestial Horizon */}
        <div className="absolute top-0 right-0 w-full md:w-4/5 h-full bg-gradient-to-l from-[#FFDE82]/20 via-[#D8B45A]/10 to-transparent pointer-events-none mix-blend-screen z-2" />
        
        {/* Soft Warm Radial Sunbeam Glow in Upper Celestial Sphere */}
        <div className="absolute -top-16 right-4 sm:right-16 md:right-1/4 w-80 sm:w-96 md:w-[540px] h-80 sm:h-96 md:h-[540px] bg-gradient-to-br from-[#FFE494]/22 via-[#D8B45A]/12 to-transparent rounded-full blur-3xl pointer-events-none mix-blend-screen z-2" />

        {/* Subtle Royal Purple Ambient Glow in Lower Right Corner */}
        <div className="absolute bottom-0 right-0 w-full md:w-3/4 h-2/3 bg-gradient-to-t from-[#3B246B]/25 via-[#5B3FA8]/8 to-transparent pointer-events-none z-2" />

        {/* 3. Intelligent Responsive Scrim: Sharp text contrast on left, vibrant artwork visibility on right */}
        {/* Desktop / Tablet Horizontal Scrim */}
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#241B2F]/92 via-[#241B2F]/65 via-45% md:via-40% to-transparent pointer-events-none z-2" />
        
        {/* Mobile Vertical Scrim (Ensures full text clarity while keeping the artwork vibrant) */}
        <div className="sm:hidden absolute inset-0 bg-gradient-to-b from-[#241B2F]/90 via-[#241B2F]/60 via-60% to-[#241B2F]/80 pointer-events-none z-2" />

        {/* Subtle Vertical Edge Tapers (Seamless header & bottom border integration) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#241B2F]/30 via-transparent to-[#241B2F]/50 pointer-events-none z-2" />
      </div>

      {/* Decorative Gold Border Line Accent at Top & Bottom */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B45A]/70 to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B45A]/80 to-transparent pointer-events-none z-10" />

      {/* 4. Banner Content Container: Responsive full-width layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 lg:py-20 flex flex-col justify-center">
        
        {/* Breadcrumb Navigation (Optional) */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5">
            <ol className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs text-[#FAF8F3]/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="flex items-center gap-1.5 sm:gap-2">
                  {idx === 0 ? (
                    <button
                      onClick={crumb.onClick}
                      className="inline-flex items-center gap-1 text-[#FAF8F3] hover:text-[#D8B45A] transition-colors cursor-pointer"
                    >
                      <Home className="w-3.5 h-3.5 text-[#D8B45A]" />
                      <span>{crumb.label}</span>
                    </button>
                  ) : crumb.isActive ? (
                    <span className="text-[#D8B45A] font-bold" aria-current="page">
                      {crumb.label}
                    </span>
                  ) : (
                    <button
                      onClick={crumb.onClick}
                      className="text-[#FAF8F3]/90 hover:text-[#D8B45A] transition-colors cursor-pointer"
                    >
                      {crumb.label}
                    </button>
                  )}
                  {idx < breadcrumbs.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-[#D8B45A] shrink-0" />
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Sacred Invocation Badge */}
        {badge && (
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-lg bg-[#3B246B]/85 backdrop-blur-md border border-[#D8B45A]/70 shadow-lg text-xs font-bold text-[#D8B45A] mb-3.5 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B45A] fill-[#D8B45A]/40 shrink-0" />
            <span className="font-vedic tracking-wide">{badge}</span>
          </div>
        )}

        {/* Main Title (Hindi Vedic Typography - Bright Warm White with Crisp Legibility) */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-vedic text-[#FFFFFF] tracking-tight max-w-3xl leading-[1.15] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
          {title}
        </h1>

        {/* Subtitle / English Complement */}
        <div className="mt-2.5 sm:mt-3 flex flex-col gap-1 max-w-2xl">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#D8B45A] font-vedic leading-snug drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
            {subtitle}
          </p>

          {englishTitle && (
            <p className="text-xs sm:text-sm font-bold tracking-wider text-[#FAF8F3]/90 uppercase font-cinzel drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              {englishTitle}
            </p>
          )}
        </div>

        {/* Detailed Descriptive Excerpt (if provided) */}
        {description && (
          <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-[#FAF8F3] font-normal max-w-2xl leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
            {description}
          </p>
        )}

        {/* Optional Action Buttons or Interactive Elements */}
        {children && <div className="mt-6 sm:mt-8">{children}</div>}

        {/* 5. Subtle Celestial Banner Rotation Dots (When multiple images present) */}
        {bannerList.length > 1 && !prefersReducedMotion && (
          <div
            className="flex items-center gap-1.5 mt-6 sm:mt-8 self-start bg-[#241B2F]/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#D8B45A]/30"
            aria-label="Banner Rotation Indicators"
          >
            {bannerList.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`transition-all duration-500 rounded-full cursor-pointer ${
                  dotIdx === currentIndex
                    ? 'w-6 h-1.5 bg-[#D8B45A] shadow-[0_0_8px_rgba(216,180,90,0.8)]'
                    : 'w-1.5 h-1.5 bg-[#FAF8F3]/40 hover:bg-[#FAF8F3]/70'
                }`}
                aria-label={`Go to banner slide ${dotIdx + 1}`}
                aria-current={dotIdx === currentIndex ? 'true' : 'false'}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

