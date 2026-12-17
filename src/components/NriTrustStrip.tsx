import React from 'react';
import { Clock, Globe, PhoneCall, CreditCard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { NRI_INFO_COPY } from '../data/nriInfoCopy';

interface NriTrustStripProps {
  compact?: boolean;
  className?: string;
}

export const NriTrustStrip: React.FC<NriTrustStripProps> = ({ compact = false, className = '' }) => {
  const { language } = useLanguage();
  const copy = NRI_INFO_COPY[language];

  if (compact) {
    return (
      <div className={`rounded-2xl bg-[#FAF8F3] border border-[#D8B45A]/50 p-4 space-y-2.5 text-xs ${className}`}>
        <div className="inline-flex items-center gap-1.5 font-bold text-[#5B3FA8] text-[11px] uppercase tracking-wide">
          <Globe className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" />
          <span>{copy.badge}</span>
        </div>
        <div className="flex items-start gap-2 text-[#241B2F]">
          <Clock className="w-3.5 h-3.5 text-[#B88A2A] shrink-0 mt-0.5" />
          <span>
            <strong>{copy.timingLabel}:</strong> {copy.timingValue}
          </span>
        </div>
        <div className="flex items-start gap-2 text-[#241B2F]">
          <PhoneCall className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
          <span>{copy.callValue}</span>
        </div>
        <div className="flex items-start gap-2 text-[#6F6578]">
          <CreditCard className="w-3.5 h-3.5 text-[#5B3FA8] shrink-0 mt-0.5" />
          <span>{copy.paymentValue}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-3xl bg-[#FFFFFF] border border-[#D8B45A]/45 p-5 sm:p-6 shadow-sm ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E7DED0]">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#5B3FA8] uppercase tracking-wider">
          <Globe className="w-4 h-4 text-[#B88A2A] shrink-0" />
          <span>{copy.badge}</span>
        </div>
        <span className="text-[11px] sm:text-xs font-medium text-[#6F6578]">
          {copy.regions}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0]/80">
          <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#D8B45A]/50 flex items-center justify-center text-[#B88A2A] shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#5B3FA8]">{copy.timingLabel}</div>
            <div className="font-semibold text-[#241B2F] mt-0.5">{copy.timingValue}</div>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0]/80">
          <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#15803D] shrink-0">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#15803D]">{copy.callLabel}</div>
            <div className="font-semibold text-[#241B2F] mt-0.5">{copy.callValue}</div>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0]/80">
          <div className="w-9 h-9 rounded-xl bg-[#F3EEE4] border border-[#5B3FA8]/25 flex items-center justify-center text-[#5B3FA8] shrink-0">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#5B3FA8]">{copy.paymentLabel}</div>
            <div className="font-medium text-[#241B2F] mt-0.5 leading-snug">{copy.paymentValue}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
