import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const PrivacyBanner: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section id="privacy-banner" className="py-6 bg-[#F3EEE4] border-y border-[#E7DED0]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
          <div className="p-2 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/40 text-[#5B3FA8] flex-shrink-0 shadow-xs">
            <Lock className="w-4 h-4 text-[#B88A2A]" />
          </div>
          <p className="text-xs sm:text-sm text-[#6F6578] leading-relaxed">
            <span className="font-bold text-[#3B246B]">{t.privacyBanner.label} </span>
            {t.privacyBanner.text}
          </p>
        </div>
      </div>
    </section>
  );
};
