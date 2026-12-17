import React from 'react';
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { useLanguage } from '../context/LanguageContext';

interface FinalCTAProps {
  onOpenConsultation?: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenConsultation }) => {
  const { t } = useLanguage();
  return (
    <section id="final-cta" className="relative py-10 lg:py-14 bg-[#FAF8F3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#3B246B] via-[#5B3FA8] to-[#2D1B54] border-2 border-[#D8B45A]/50 shadow-xl p-8 sm:p-12 lg:p-16 overflow-hidden text-center flex flex-col items-center justify-center">
          <div className="relative z-10 inline-flex items-center gap-2 text-xs font-bold text-[#FFD97D] mb-5 tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B45A]" />
            <span>{PANDIT_INFO.spiritualGreeting}</span>
          </div>

          <h2 className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-bold font-vedic text-[#FFFFFF] max-w-2xl leading-tight text-balance">
            {t.finalCta.headingStart}{' '}
            <span className="text-[#FFD97D]">{t.finalCta.headingHighlight}</span>
          </h2>

          <p className="relative z-10 mt-4 text-base sm:text-lg text-[#FAF8F3]/90 max-w-xl">
            {t.finalCta.subtitle}
          </p>

          <p className="relative z-10 mt-2 text-xs sm:text-sm font-cinzel text-[#FFD97D] font-bold tracking-wide">
            Vedic Astrology · Kundli · Vastu Consultation · Haridwar
          </p>

          <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="final-cta-whatsapp-button"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-[#FFFFFF] bg-[#15803D] hover:bg-[#166534] border border-[#86EFAC]/40 shadow-lg transition-colors min-h-[52px]"
            >
              <MessageSquare className="w-4 h-4 text-[#FFFFFF]" />
              <span>{t.finalCta.waBtn}</span>
            </a>

            <button
              type="button"
              id="final-cta-primary-button"
              onClick={onOpenConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-[#241B2F] bg-[#FAF8F3] hover:bg-white shadow-lg border border-white/60 transition-colors cursor-pointer min-h-[52px]"
            >
              <span>{t.finalCta.primaryBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#241B2F]" />
            </button>
          </div>

          <div className="relative z-10 mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#FAF8F3]/85 font-medium">
            <span>{t.finalCta.pill1}</span>
            <span aria-hidden="true" className="text-[#FFD97D]">·</span>
            <span>{t.finalCta.pill2}</span>
            <span aria-hidden="true" className="text-[#FFD97D]">·</span>
            <span>{t.finalCta.pill3}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
