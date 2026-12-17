import React from 'react';
import { MessageSquareQuote, ArrowRight, Info } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { useLanguage } from '../context/LanguageContext';

interface TestimonialsPreviewProps {
  onNavigateTestimonials?: () => void;
}

export const TestimonialsPreview: React.FC<TestimonialsPreviewProps> = ({
  onNavigateTestimonials,
}) => {
  const { language, t } = useLanguage();

  const featured = TESTIMONIALS_DATA.slice(0, 3);

  return (
    <section
      id="testimonials-preview"
      className="relative py-12 lg:py-16 bg-[#FAF8F3] border-b border-[#E7DED0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2.5">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{t.testimonialsPreview.badge}</span>
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight text-balance">
            {t.testimonialsPreview.headingStart}{' '}
            <span className="gold-gradient-text">{t.testimonialsPreview.headingHighlight}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#554961]">
            {t.testimonialsPreview.subtitle}
          </p>
        </div>

        {/* Verified Client Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((item) => {
            const name = language === 'pa' ? item.namePa : language === 'en' ? item.nameEn : item.name;
            const location = language === 'pa' ? item.locationPa : language === 'en' ? item.locationEn : item.location;
            const quote = language === 'pa' ? item.quotePa : language === 'en' ? item.quoteEn : item.quote;
            const highlight = language === 'pa' ? item.highlightPa : language === 'en' ? item.highlightEn : item.highlight;
            const date = language === 'pa' ? item.datePa : language === 'en' ? item.dateEn : item.date;

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8A671F] font-semibold mb-3">
                    <span>{item.service}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#554961] font-normal">{date}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold font-vedic text-[#3B246B] mb-2.5 leading-snug">
                    “{highlight}”
                  </h3>

                  <p className="text-xs sm:text-sm text-[#554961] leading-relaxed">
                    {quote}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#E7DED0] text-xs">
                  <div className="font-bold text-[#241B2F]">{name}</div>
                  <div className="text-[#554961] mt-0.5">{location}</div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Google Business Profile Architecture-Ready Placeholder */}
        <div
          id="gbp-reviews-status"
          className="mt-8 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A]/60 p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#5B3FA8] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-[#241B2F]">
                {t.testimonialsPreview.gbpTitle}
              </h3>
              <p className="text-xs text-[#554961] mt-1 leading-relaxed">
                {t.testimonialsPreview.gbpDesc}
              </p>
            </div>
          </div>

          {onNavigateTestimonials && (
            <button
              type="button"
              onClick={onNavigateTestimonials}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer min-h-[44px] whitespace-nowrap"
            >
              <span>{t.testimonialsPreview.viewAllBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#FFD97D]" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
