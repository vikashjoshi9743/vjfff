import React, { useState } from 'react';
import { Award, Compass, Sparkles, MapPin, CheckCircle, ShieldCheck, ArrowRight, FileCheck2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FounderPreviewProps {
  onNavigateAbout?: () => void;
  onNavigateServices?: () => void;
}

export const FounderPreview: React.FC<FounderPreviewProps> = ({
  onNavigateAbout,
  onNavigateServices,
}) => {
  const [imageError, setImageError] = useState(false);
  const { t } = useLanguage();

  return (
    <section id="about-preview" className="relative py-12 lg:py-16 bg-[#F3EEE4] overflow-hidden border-b border-[#E7DED0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Portrait Frame + Transparent Notice */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#D8B45A]/80 overflow-hidden shadow-lg p-4 sm:p-5 flex flex-col items-center justify-center text-center">
                <div className="w-full aspect-[4/5] rounded-xl bg-gradient-to-b from-[#FAF8F3] via-[#F3EEE4] to-[#FAF8F3] border border-[#D8B45A]/40 flex flex-col items-center justify-center relative overflow-hidden">
                  {!imageError ? (
                    <img
                      src="/images/pandit-sarwan-ji.webp"
                      alt="Pandit Sarwan Ji — Vedic Astrologer Representation Visual"
                      width={720}
                      height={964}
                      loading="lazy"
                      decoding="async"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-4 p-6">
                      <div className="w-24 h-24 rounded-full bg-[#FFFFFF] border-2 border-[#D8B45A] flex items-center justify-center shadow-sm">
                        <span className="text-4xl select-none text-[#5B3FA8]">🙏</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-[#8A671F] font-bold tracking-widest uppercase font-cinzel">
                          VEDIC ASTROLOGER
                        </span>
                        <h3 className="text-2xl font-bold text-[#241B2F] font-cinzel tracking-wider">
                          PANDIT SARWAN JI
                        </h3>
                        <div className="flex items-center justify-center gap-1.5 text-xs text-[#5B3FA8] font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-[#B88A2A]" />
                          <span>HARIDWAR, UTTARAKHAND</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Honest Caption */}
                <div className="mt-4 w-full px-1 text-left space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#3B246B] font-semibold">
                      <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                      <span>{t.founder.vedicAuth}</span>
                    </span>
                    <span className="font-cinzel text-[#8A671F] font-bold">HARIDWAR PEETH</span>
                  </div>
                  <p className="text-[11px] text-[#554961] leading-snug">
                    {t.founder.photoNotice}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Introduction & Verification-Ready Credentials */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>{t.founder.badge}</span>
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight text-balance">
              {t.founder.headingStart}{' '}
              <span className="gold-gradient-text">{t.founder.headingHighlight}</span>
            </h2>

            <p className="mt-3 text-base sm:text-lg font-cinzel font-semibold text-[#5B3FA8]">
              {t.founder.subtitle}
            </p>

            <div className="mt-5 space-y-3.5 text-[#554961] text-sm sm:text-base leading-relaxed">
              <p>{t.founder.para1}</p>
              <p className="text-[#241B2F] font-medium">{t.founder.para2}</p>
            </div>

            {/* Core Values Grid */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs">
                <CheckCircle className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#241B2F]">{t.founder.f1Title}</h3>
                  <p className="text-xs text-[#554961] mt-0.5">{t.founder.f1Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs">
                <Award className="w-5 h-5 text-[#B88A2A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#241B2F]">{t.founder.f2Title}</h3>
                  <p className="text-xs text-[#554961] mt-0.5">{t.founder.f2Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs">
                <CheckCircle className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#241B2F]">{t.founder.f3Title}</h3>
                  <p className="text-xs text-[#554961] mt-0.5">{t.founder.f3Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs">
                <ShieldCheck className="w-5 h-5 text-[#5B3FA8] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#241B2F]">{t.founder.f4Title}</h3>
                  <p className="text-xs text-[#554961] mt-0.5">{t.founder.f4Desc}</p>
                </div>
              </div>
            </div>

            {/* Verification Pending / Upload-Ready Credentials Notice */}
            <div className="mt-5 w-full rounded-xl bg-[#FAF8F3] border border-[#D8B45A]/60 p-4 flex items-start gap-3">
              <FileCheck2 className="w-5 h-5 text-[#5B3FA8] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#3B246B]">
                  {t.founder.credSlotTitle}
                </p>
                <p className="text-xs text-[#554961] mt-1 leading-relaxed">
                  {t.founder.credSlotDesc}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={onNavigateAbout}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] shadow-sm transition-colors cursor-pointer min-h-[48px]"
              >
                <span>{t.founder.readMoreBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#FFD97D]" />
              </button>

              <button
                type="button"
                onClick={onNavigateServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#241B2F] bg-[#FFFFFF] hover:bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A] transition-colors cursor-pointer min-h-[48px]"
              >
                <Compass className="w-4 h-4 text-[#5B3FA8]" />
                <span>{t.founder.viewServicesBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
