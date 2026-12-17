import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  ArrowRight,
  Heart,
  HeartHandshake,
  Users,
  Home,
  Baby,
  Compass,
  Briefcase,
  TrendingUp,
  Building,
  Coins,
  Plane,
  Globe,
  Building2,
  BookMarked,
  Sun,
  SunMedium,
  User
} from 'lucide-react';
import { SERVICES_DATA } from '../data/astrologyData';
import { ServiceItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ServiceMarqueeProps {
  onSelectServiceSlug: (slug: string) => void;
}

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Heart':
      return <Heart className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'HeartHandshake':
      return <HeartHandshake className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Users':
      return <Users className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Home':
      return <Home className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Baby':
      return <Baby className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Compass':
      return <Compass className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Briefcase':
      return <Briefcase className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'TrendingUp':
      return <TrendingUp className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Building':
      return <Building className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Coins':
      return <Coins className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Plane':
      return <Plane className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Globe':
      return <Globe className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Building2':
      return <Building2 className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'BookMarked':
      return <BookMarked className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'Sun':
      return <Sun className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'SunMedium':
      return <SunMedium className="w-3.5 h-3.5 text-[#D8B45A]" />;
    case 'User':
      return <User className="w-3.5 h-3.5 text-[#D8B45A]" />;
    default:
      return <Sparkles className="w-3.5 h-3.5 text-[#D8B45A]" />;
  }
};

interface MarqueeCardProps {
  service: ServiceItem;
  onSelect: () => void;
  uniqueKey: string;
  warmImages: boolean;
}

const MarqueeCard: React.FC<MarqueeCardProps> = ({ service, onSelect, uniqueKey, warmImages }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const { language, t } = useLanguage();

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, [service.imageUrl, warmImages]);

  return (
    <div
      id={`marquee-card-${uniqueKey}`}
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      aria-label={`सेवा विवरण देखें: ${service.title} (${service.titleEn})`}
      className="group w-[260px] sm:w-[285px] lg:w-[305px] shrink-0 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#D8B45A] p-3.5 shadow-sm hover:shadow-xl hover:shadow-[#5B3FA8]/12 transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#5B3FA8]/50 flex flex-col justify-between"
    >
      {/* Top Photographic Visual (Aspect 4:3) */}
      <div className={`relative w-full aspect-[4/3] rounded-xl overflow-hidden select-none ${imageLoaded ? 'bg-[#241B2F]' : 'bg-[#EDE6D8]'}`}>
        {!imageError ? (
          <img
            ref={imgRef}
            src={service.imageUrl}
            alt={service.imageAlt || `${service.title} - Astrology Visual`}
            width={720}
            height={540}
            loading={warmImages ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover object-[center_25%] group-hover:scale-105 transition-[transform,opacity] duration-500 ease-out ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#3B246B] via-[#241B2F] to-[#5B3FA8] flex items-center justify-center p-4 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FAF8F3]/10 border border-[#D8B45A]/40 flex items-center justify-center text-[#D8B45A]">
              {getServiceIcon(service.icon)}
            </div>
          </div>
        )}

        {/* Subtle Bottom Gradient Overlay for English Label */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1025]/70 via-transparent to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#241B2F]/85 backdrop-blur-xs border border-[#D8B45A]/80 text-[9px] font-bold text-[#FAF8F3] tracking-wider uppercase shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D8B45A]" />
            <span className="text-[#D8B45A]">{service.label || 'Vedic'}</span>
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#241B2F]/75 backdrop-blur-xs text-[10px] font-cinzel font-bold text-[#FAF8F3]/90 border border-white/10">
            {service.number}
          </span>
        </div>

        {/* Bottom English Label in Visual */}
        <div className="absolute bottom-2 left-2.5 right-2.5 z-10">
          <span className="text-[11px] font-cinzel font-bold text-[#FAF8F3] tracking-wide truncate block drop-shadow-xs">
            {service.titleEn}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="pt-3 pb-1 flex flex-col flex-1 justify-between">
        <div>
          {/* Service Title with Icon */}
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded-lg bg-[#FAF8F3] border border-[#D8B45A]/50 flex items-center justify-center shrink-0 shadow-2xs">
              {getServiceIcon(service.icon)}
            </div>
            <h3 className="text-sm sm:text-[15px] font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors truncate">
              {language === 'en' ? service.titleEn : service.title}
            </h3>
          </div>

          {/* Short Description */}
          <p className="text-xs text-[#554961] font-medium leading-relaxed line-clamp-2 min-h-[34px]">
            {service.description}
          </p>
        </div>

        {/* Bottom Link Action */}
        <div className="mt-3 pt-2.5 border-t border-[#E7DED0] flex items-center justify-between">
          <span className="text-[10px] font-bold font-cinzel text-[#8A671F] tracking-wider uppercase">
            {service.category || 'GUIDANCE'}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#5B3FA8]/8 text-xs font-bold text-[#5B3FA8] group-hover:bg-[#5B3FA8] group-hover:text-white transition-colors">
            <span>{t.marquee.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
};

export const ServiceMarquee: React.FC<ServiceMarqueeProps> = ({ onSelectServiceSlug }) => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [warmImages, setWarmImages] = useState(false);

  // Pre-warm each unique marquee image once when the user scrolls near the marquee,
  // keeping initial above-the-fold Hero LCP completely uncontested (lazy on SSR/initial paint).
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    const triggerWarm = () => {
      setWarmImages(true);
      const uniqueUrls = Array.from(new Set(SERVICES_DATA.map((s) => s.imageUrl).filter(Boolean)));
      uniqueUrls.forEach((url) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      });
    };

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          triggerWarm();
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="service-marquee-section"
      className="relative py-4 lg:py-6 bg-[#FAF8F3] border-b border-[#E7DED0] overflow-hidden w-full max-w-full"
      aria-label="Consultation Services Marquee"
    >
      {/* Background Subtle Accent Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-64 bg-[#5B3FA8]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-64 bg-[#D8B45A]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8B45A]/70 text-xs font-bold text-[#5B3FA8] mb-3.5 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
          <span className="font-cinzel tracking-wider">{t.marquee.badge}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-vedic text-[#241B2F] tracking-tight">
          {t.marquee.headingStart} <span className="gold-gradient-text">{t.marquee.headingHighlight}</span>
        </h2>

        <p className="mt-2 text-sm sm:text-base text-[#6F6578] max-w-2xl mx-auto leading-relaxed">
          {t.marquee.subtitle}
        </p>
      </div>

      {/* Horizontal Continuous Moving Card Strip */}
      <div className="relative w-full overflow-hidden mt-4 sm:mt-5 service-marquee-container group">
        
        {/* Subtle Edge Fading Gradients for Smooth Seamless Entry/Exit */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-20 lg:w-28 z-20 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/80 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-20 lg:w-28 z-20 bg-gradient-to-l from-[#FAF8F3] via-[#FAF8F3]/80 to-transparent" />

        {/* Moving Track: 2 copies of SERVICES_DATA for 100% Seamless Infinite Loop */}
        <div className="service-marquee-track flex items-stretch gap-3 sm:gap-4 py-2 px-2">
          {/* Copy 1 */}
          {SERVICES_DATA.map((service) => (
            <MarqueeCard
              key={`c1-${service.id}`}
              uniqueKey={`c1-${service.id}`}
              service={service}
              warmImages={warmImages}
              onSelect={() => onSelectServiceSlug(service.id)}
            />
          ))}

          {/* Copy 2 (Seamless continuation) */}
          {SERVICES_DATA.map((service) => (
            <MarqueeCard
              key={`c2-${service.id}`}
              uniqueKey={`c2-${service.id}`}
              service={service}
              warmImages={warmImages}
              onSelect={() => onSelectServiceSlug(service.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
