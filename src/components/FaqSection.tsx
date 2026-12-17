import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const FaqSection: React.FC = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq-section" className="relative py-12 lg:py-16 bg-[#F3EEE4] border-b border-[#E7DED0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{t.faq.badge}</span>
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold font-vedic text-[#241B2F] leading-tight text-balance">
            {t.faq.headingStart}{' '}
            <span className="gold-gradient-text">{t.faq.headingHighlight}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#554961]">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-button-${idx}`;

            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] overflow-hidden shadow-xs"
              >
                <h3>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F3]/70 transition-colors cursor-pointer min-h-[52px]"
                  >
                    <span className="text-sm sm:text-base font-bold font-vedic text-[#241B2F]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5B3FA8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#554961] leading-relaxed border-t border-[#E7DED0]/60"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
