import React, { useState } from 'react';
import {
  Sparkles,
  Compass,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
  Award,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { PAGE_BANNERS } from '../data/bannerVisuals';
import { PageBanner } from '../components/PageBanner';
import { useLanguage } from '../context/LanguageContext';
import { KUNDLI_PAGE_COPY } from '../data/innerPagesTranslations';
import { NriTrustStrip } from '../components/NriTrustStrip';
import { GunaMilanMiniWidget } from '../components/GunaMilanMiniWidget';

interface KundliPageProps {
  onOpenConsultation: (topicOrServiceName?: string) => void;
  onNavigateHome: () => void;
}

export const KundliPage: React.FC<KundliPageProps> = ({
  onOpenConsultation,
  onNavigateHome,
}) => {
  const { language } = useLanguage();
  const copy = KUNDLI_PAGE_COPY[language];
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const pillarIcons = [Compass, Clock, Sparkles, ShieldCheck, BookOpen, Award];
  const checklistIcons = [UserCheck, Calendar, Clock, MapPin];

  return (
    <div id="kundli-page-root" className="w-full bg-[#FAF8F3] text-[#241B2F] pb-16">
      <PageBanner
        id="kundli-page-banner"
        image={PAGE_BANNERS.kundli.image}
        images={PAGE_BANNERS.kundli.images}
        badge={PAGE_BANNERS.kundli.badge}
        title={copy.bannerTitle}
        subtitle={copy.bannerSubtitle}
        englishTitle={PAGE_BANNERS.kundli.englishTitle}
        description={copy.bannerDesc}
        objectPosition={PAGE_BANNERS.kundli.objectPosition}
        breadcrumbs={[
          { label: 'Home', onClick: onNavigateHome },
          { label: copy.breadcrumb, isActive: true },
        ]}
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          <button
            onClick={() => onOpenConsultation('kundli-grah-dosh')}
            className="px-6 sm:px-8 py-3.5 rounded-xl bg-[#D8B45A] hover:bg-[#C9A348] text-[#241B2F] font-bold text-sm shadow-md shadow-[#D8B45A]/20 transition-colors cursor-pointer min-h-[44px]"
          >
            {copy.bookBtn}
          </button>

          <a
            href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
              '🙏 प्रणाम पंडित जी, मुझे अपनी जन्म कुंडली का विश्लेषण करवाना है।'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] border border-[#86EFAC]/40 text-white font-bold text-sm transition-colors min-h-[48px] shadow-md"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>{copy.waBtn}</span>
          </a>
        </div>
      </PageBanner>

      {/* Preserved Interactive 36 Guna Milan Compatibility Preview */}
      <GunaMilanMiniWidget
        onNavigateKundli={() => {
          const el = document.getElementById('kundli-checklist-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigateConsultation={(topic) => onOpenConsultation(topic || 'marriage-life')}
      />

      <div id="kundli-checklist-section" className="pt-10 sm:pt-14" />

      {/* Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#B88A2A] uppercase tracking-widest font-cinzel">
              {copy.checklistBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F] mt-1">
              {copy.checklistHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#6F6578] mt-2">
              {copy.checklistDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {copy.checklist.map((item, idx) => {
              const Icon = checklistIcons[idx] || UserCheck;
              return (
                <div key={idx} className="bg-[#FAF8F3] p-5 rounded-2xl border border-[#E7DED0]/80">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#D8B45A] flex items-center justify-center text-[#5B3FA8] mb-3 shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-vedic font-bold text-base text-[#241B2F]">{item.title}</h3>
                  <p className="text-xs text-[#6F6578] mt-1">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 Key Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#5B3FA8] uppercase tracking-widest font-cinzel">
            {copy.pillarsBadge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F] mt-1">
            {copy.pillarsHeading}
          </h2>
          <p className="text-xs sm:text-sm text-[#6F6578] mt-2">
            {copy.pillarsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {copy.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] || Compass;
            return (
              <div
                key={idx}
                className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E7DED0] hover:border-[#D8B45A] transition-colors shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F3EEE4] border border-[#D8B45A]/50 flex items-center justify-center text-[#5B3FA8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-full bg-[#FAF8F3] text-[#B88A2A] border border-[#E7DED0]">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-vedic text-[#241B2F]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#B88A2A] font-cinzel uppercase tracking-wider mt-0.5 mb-2">
                    {pillar.titleEn}
                  </p>
                  <p className="text-xs sm:text-sm text-[#6F6578] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-5 mt-4 border-t border-[#E7DED0]/60 flex items-center justify-between text-xs font-semibold text-[#5B3FA8]">
                  <span>{copy.pillarFooter}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B88A2A]" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] overflow-hidden shadow-sm">
          <div className="bg-[#F3EEE4] p-6 text-center border-b border-[#E7DED0]">
            <h2 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F]">
              {copy.compareHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#6F6578] mt-1">
              {copy.compareSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E7DED0]">
            <div className="p-6 sm:p-8 bg-[#FAF8F3]/50">
              <h3 className="font-bold text-[#6F6578] text-sm uppercase tracking-wider mb-4 font-cinzel">
                {copy.autoTitle}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#6F6578]">
                {copy.autoPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✕</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 bg-[#FFFFFF]">
              <h3 className="font-bold text-[#5B3FA8] text-sm uppercase tracking-wider mb-4 font-cinzel flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B88A2A]" />
                {copy.panditTitle}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#241B2F]">
                {copy.panditPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NRI Clarity Strip */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <NriTrustStrip />
      </section>

      {/* Kundli FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-[#5B3FA8] uppercase tracking-widest font-cinzel">
            KUNDLI FAQS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F] mt-1">
            {copy.faqHeading}
          </h2>
        </div>

        <div className="space-y-3">
          {copy.faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="bg-[#FFFFFF] rounded-xl border border-[#E7DED0] overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-vedic font-bold text-[#241B2F] text-sm sm:text-base hover:text-[#5B3FA8] transition-colors cursor-pointer min-h-[48px]"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#B88A2A] shrink-0" />
                    {faq.q}
                  </span>
                  <span className={`text-lg font-bold transition-transform duration-200 ${isOpen ? 'rotate-45 text-[#5B3FA8]' : 'text-[#6F6578]'}`}>
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#6F6578] leading-relaxed border-t border-[#E7DED0]/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#3B246B] via-[#4A308E] to-[#241B2F] text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-[#F5D77A] tracking-widest uppercase font-cinzel">
              {copy.ctaBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-vedic mt-2 mb-4 leading-tight">
              {copy.ctaHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F3]/80 leading-relaxed mb-8">
              {copy.ctaDesc}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onOpenConsultation('kundli-grah-dosh')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#D8B45A] hover:bg-[#C5A045] text-[#241B2F] font-bold text-sm shadow-md transition-colors cursor-pointer min-h-[44px]"
              >
                {copy.ctaFormBtn}
              </button>

              <a
                href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
                  '🙏 प्रणाम पंडित जी, मुझे अपनी कुंडली का विश्लेषण करवाना है।'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp (+91 {PANDIT_INFO.phone})</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
