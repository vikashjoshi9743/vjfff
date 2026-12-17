import React, { useState } from 'react';
import { MessageSquare, Phone, X, ChevronUp, Sparkles, ShieldCheck } from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { useLanguage } from '../context/LanguageContext';

interface FloatingActionWidgetProps {
  onOpenConsultation: () => void;
}

export const FloatingActionWidget: React.FC<FloatingActionWidgetProps> = ({ onOpenConsultation }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      {/* ========================================================= */}
      {/* 1. DESKTOP FLOATING ROYAL SPEED DIAL (Bottom Right)       */}
      {/* ========================================================= */}
      <aside
        id="desktop-floating-consult"
        aria-label="त्वरित परामर्श सहायता"
        className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end pointer-events-auto"
      >
        {isExpanded ? (
          <div className="relative w-80 rounded-2xl bg-[#241B2F]/95 backdrop-blur-xl border border-[#D8B45A]/60 shadow-2xl p-4 text-white">
            {/* Top Close / Minimize Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-[#D8B45A]/25">
              <span className="text-xs font-semibold text-[#FFDE82] tracking-wider font-cinzel">
                {t.floating.widgetTitle}
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="p-1.5 rounded-full text-[#FAF8F3]/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="परामर्श विजेट छोटा करें"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Pandit Ji Profile Strip */}
            <div className="flex items-center gap-3 my-3">
              <div className="relative w-12 h-12 rounded-full border-2 border-[#D8B45A] overflow-hidden shrink-0 shadow-md bg-[#3B246B] flex items-center justify-center">
                {!imgError ? (
                  <img
                    src="/images/pandit-sarwan-ji.webp"
                    alt="Pandit Sarwan Ji"
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span className="font-vedic text-lg font-bold text-[#FFDE82]">ॐ</span>
                )}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-vedic leading-tight">
                  {t.floating.panditName}
                </h4>
                <p className="text-[11px] text-[#D8B45A] font-medium mt-0.5">
                  {t.floating.panditSub}
                </p>
              </div>
            </div>

            {/* Privacy Promise */}
            <p className="text-[11px] text-[#FAF8F3]/80 leading-relaxed mb-3 bg-[#3B246B]/50 px-3 py-2 rounded-xl border border-[#D8B45A]/20 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{t.floating.privacy}</span>
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2">
              {/* WhatsApp Direct Chat */}
              <a
                href={PANDIT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-xs shadow-md transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.floating.waBtn}</span>
              </a>

              {/* Instant Call */}
              <a
                href={`tel:+91${PANDIT_INFO.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B246B] hover:bg-[#4E2D8B] border border-[#D8B45A]/45 text-[#FFDE82] hover:text-white font-semibold text-xs transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{t.floating.callBtn}</span>
              </a>

              {/* Consultation Form CTA */}
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false);
                  onOpenConsultation();
                }}
                className="w-full text-center text-xs font-medium text-[#FAF8F3]/80 hover:text-[#FFDE82] py-1.5 transition-colors cursor-pointer"
              >
                {t.floating.formLink}
              </button>
            </div>
          </div>
        ) : (
          /* Minimized Floating Trigger */
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#241B2F]/95 backdrop-blur-xl border border-[#D8B45A]/80 text-white shadow-xl hover:border-[#FFDE82] transition-all cursor-pointer"
            aria-label="परामर्श विजेट खोलें"
          >
            <div className="w-8 h-8 rounded-full border border-[#D8B45A]/70 overflow-hidden shrink-0 bg-[#3B246B] flex items-center justify-center">
              {!imgError ? (
                <img
                  src="/images/pandit-sarwan-ji.webp"
                  alt="Pandit Sarwan Ji"
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="font-vedic text-sm font-bold text-[#FFDE82]">ॐ</span>
              )}
            </div>
            <div className="text-left">
              <div className="text-xs font-bold font-vedic text-white group-hover:text-[#FFDE82] transition-colors whitespace-nowrap">
                {t.floating.triggerTitle}
              </div>
              <div className="text-[10px] text-[#D8B45A] font-medium whitespace-nowrap">
                {t.floating.triggerSub}
              </div>
            </div>
            <ChevronUp className="w-4 h-4 text-[#D8B45A]" />
          </button>
        )}
      </aside>

      {/* ========================================================= */}
      {/* 2. MOBILE STICKY LUXURY ACTION BAR (Fixed at bottom)      */}
      {/* ========================================================= */}
      <nav
        id="mobile-sticky-action-dock"
        aria-label="त्वरित संपर्क"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1D1427]/95 backdrop-blur-xl border-t border-[#D8B45A]/35 px-3 py-2 shadow-[0_-6px_20px_rgba(0,0,0,0.35)] flex items-center justify-between gap-2 pb-[calc(8px+env(safe-area-inset-bottom))]"
      >
        {/* Direct Call Button */}
        <a
          href={`tel:+91${PANDIT_INFO.phone}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#2E1853] border border-[#D8B45A]/45 text-[#FFDE82] font-semibold text-xs active:scale-95 transition-transform whitespace-nowrap min-h-[42px]"
        >
          <Phone className="w-4 h-4 text-[#D8B45A]" />
          <span>{t.floating.mobileCall}</span>
        </a>

        {/* WhatsApp Direct Chat */}
        <a
          href={PANDIT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.3] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-xs shadow-md active:scale-95 transition-transform whitespace-nowrap min-h-[42px]"
        >
          <MessageSquare className="w-4 h-4" />
          <span>{t.floating.mobileWa}</span>
        </a>

        {/* Quick Consultation Form Trigger */}
        <button
          type="button"
          onClick={onOpenConsultation}
          className="px-3.5 py-2.5 rounded-xl bg-[#D8B45A] text-[#241B2F] font-semibold text-xs shrink-0 active:scale-95 transition-transform min-h-[42px] inline-flex items-center gap-1 whitespace-nowrap"
          aria-label="Open consultation form"
        >
          <Sparkles className="w-4 h-4" />
          <span>{t.floating.mobileForm}</span>
        </button>
      </nav>
    </>
  );
};

