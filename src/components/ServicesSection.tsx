import React from 'react';
import { Sparkles, MessageCircle, Shield, ArrowRight, Compass, Info } from 'lucide-react';
import { SERVICES_DATA, PANDIT_INFO } from '../data/astrologyData';
import { ServiceCard } from './ServiceCard';
import { ServiceItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ServicesSectionProps {
  onSelectService?: (service: ServiceItem) => void;
  onNavigateServices?: () => void;
}

const SIX_MAIN_CATEGORY_IDS = [
  'love-relationship',
  'marriage',
  'career',
  'business',
  'kundli-analysis',
  'home-vastu',
] as const;

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onNavigateServices,
}) => {
  const { t } = useLanguage();

  const sixMainCategories = SIX_MAIN_CATEGORY_IDS
    .map((id) => SERVICES_DATA.find((item) => item.id === id))
    .filter((item): item is ServiceItem => Boolean(item));

  return (
    <section id="services-preview" className="relative py-12 lg:py-16 bg-[#FAF8F3] border-b border-[#E7DED0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{t.servicesSection.badge}</span>
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight text-balance">
            {t.servicesSection.headingStart}{' '}
            <span className="gold-gradient-text">{t.servicesSection.headingHighlight}</span>
          </h2>

          <p className="mt-3.5 text-base sm:text-lg font-medium text-[#5B3FA8]">
            {t.servicesSection.subtitle}
          </p>

          <p className="mt-2 text-xs sm:text-sm text-[#554961] max-w-2xl mx-auto leading-relaxed">
            {t.servicesSection.subtext}
          </p>

          {/* Transparent Fee & Availability Notice */}
          <p className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#F3EEE4] border border-[#D8B45A]/60 text-xs sm:text-sm font-semibold text-[#3B246B]">
            <Info className="w-4 h-4 text-[#B88A2A] shrink-0" />
            <span>{t.servicesSection.feeNotice}</span>
          </p>
        </div>

        {/* Exact 6 Main Consultation Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {sixMainCategories.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>

        {/* View All Services Full Directory CTA */}
        <div className="mt-10 text-center">
          <button
            type="button"
            id="explore-all-services-btn"
            onClick={onNavigateServices}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white font-bold text-sm sm:text-base shadow-md transition-colors cursor-pointer min-h-[48px]"
          >
            <Compass className="w-4 h-4 text-[#FFD97D]" />
            <span>{t.servicesSection.viewAllBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean WhatsApp Assistance Banner */}
        <div className="mt-10 p-5 sm:p-7 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#D8B45A]/50 items-center justify-center shrink-0 hidden sm:flex">
              <Shield className="w-6 h-6 text-[#5B3FA8]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-vedic text-[#241B2F]">
                {t.servicesSection.bannerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#554961] mt-1">
                {t.servicesSection.bannerDesc}
              </p>
            </div>
          </div>

          <a
            href={PANDIT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#FFFFFF] bg-[#15803D] hover:bg-[#166534] shadow-sm transition-colors whitespace-nowrap min-h-[48px]"
          >
            <MessageCircle className="w-4 h-4 text-[#FFFFFF]" />
            <span>{t.servicesSection.waBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
