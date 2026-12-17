import React from 'react';
import { Award, GraduationCap, BookOpen, ShieldCheck, Compass, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TrustStatsProps {
  onSelectServiceSlug?: (slug: string) => void;
  onNavigateAbout?: () => void;
  onNavigateKundli?: () => void;
}

export const TrustStats: React.FC<TrustStatsProps> = ({
  onNavigateAbout,
  onNavigateKundli,
}) => {
  const { language, t } = useLanguage();

  const pillars = [
    {
      id: 'experience',
      icon: <Award className="w-5 h-5 text-[#B88A2A]" />,
      kicker: language === 'pa' ? 'ਹਰਿਦੁਆਰ ਪਰੰਪਰਾ' : language === 'en' ? 'Haridwar Tradition' : 'हरिद्वार परंपरा',
      title: language === 'pa' ? '30+ ਸਾਲਾਂ ਦਾ ਵੈਦਿਕ ਅਭਿਆਸ' : language === 'en' ? '30+ Years Vedic Practice' : '30+ वर्षों का वैदिक अभ्यास',
      desc:
        language === 'pa'
          ? 'ਪਰਾਸ਼ਰੀ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ, ਦਸ਼ਾ ਅਧਿਐਨ ਅਤੇ ਗ੍ਰਹਿ-ਗੋਚਰ ਤੇ ਆਧਾਰਿਤ ਸ਼ਾਂਤ ਸਲਾਹ।'
          : language === 'en'
          ? 'Calm guidance rooted in classical Parashari chart reading, Dasha cycles, and planetary transits.'
          : 'पाराशरी कुंडली विश्लेषण, दशा अध्ययन और ग्रह-गोचर पर आधारित शांत परामर्श।',
    },
    {
      id: 'scholarship',
      icon: <GraduationCap className="w-5 h-5 text-[#5B3FA8]" />,
      kicker: language === 'pa' ? 'ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ' : language === 'en' ? 'Scriptural Background' : 'शास्त्रीय अध्ययन',
      title: language === 'pa' ? 'Ph.D. ਸੰਸਕ੍ਰਿਤ ਪਿੱਠਭੂਮੀ' : language === 'en' ? 'Ph.D. Sanskrit Background' : 'Ph.D. संस्कृत पृष्ठभूमि',
      desc:
        language === 'pa'
          ? 'ਮੂਲ ਸੰਸਕ੍ਰਿਤ ਗ੍ਰੰਥਾਂ ਦੀ ਸਮਝ ਨਾਲ ਤਰਕਪੂਰਨ ਸਲਾਹ — ਬਿਨਾਂ ਕਿਸੇ ਡਰ ਜਾਂ ਵਹਿਮ ਦੇ।'
          : language === 'en'
          ? 'Thoughtful interpretation informed by classical Sanskrit texts without fear or superstition.'
          : 'मूल संस्कृत शास्त्रों की समझ के साथ तर्कसंगत सलाह — बिना भय या अंधविश्वास के।',
    },
    {
      id: 'personal',
      icon: <BookOpen className="w-5 h-5 text-[#B88A2A]" />,
      kicker: language === 'pa' ? 'ਨਿੱਜੀ ਧਿਆਨ' : language === 'en' ? 'Personal Review' : 'व्यक्तिगत अध्ययन',
      title: language === 'pa' ? '1-on-1 ਕੁੰਡਲੀ ਮਾਰਗਦਰਸ਼ਨ' : language === 'en' ? '1-on-1 Chart Consultation' : '1-on-1 कुंडली मार्गदर्शन',
      desc:
        language === 'pa'
          ? 'ਹਰ ਸਵਾਲ ਤੇ ਵਿਅਕਤੀਗਤ ਧਿਆਨ, ਭਰਮ-ਰਹਿਤ ਸਮਝ ਅਤੇ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਗੱਲਬਾਤ।'
          : language === 'en'
          ? 'Every enquiry receives individual attention across English, Hindi, or Punjabi via phone or WhatsApp.'
          : 'हर प्रश्न पर व्यक्तिगत ध्यान और हिंदी, अंग्रेज़ी एवं पंजाबी में सहज संवाद।',
    },
    {
      id: 'ethics',
      icon: <ShieldCheck className="w-5 h-5 text-[#15803D]" />,
      kicker: language === 'pa' ? 'ਪਾਰਦਰਸ਼ੀ ਨੀਤੀ' : language === 'en' ? 'Ethical Practice' : 'पारदर्शी नीति',
      title: language === 'pa' ? 'ਸਪਸ਼ਟ ਤੇ ਗੁਪਤ ਪ੍ਰਕਿਰਿਆ' : language === 'en' ? 'Private & Realistic Counsel' : 'स्पष्ट व गोपनीय प्रक्रिया',
      desc:
        language === 'pa'
          ? 'ਕੋਈ ਝੂਠੇ ਦਾਅਵੇ ਜਾਂ ਗਾਰੰਟੀਆਂ ਨਹੀਂ; ਸਲਾਹ ਫੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮਾਂ ਤੁਹਾਡੀ ਬੇਨਤੀ ਤੋਂ ਬਾਅਦ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ।'
          : language === 'en'
          ? 'No unrealistic outcome promises; consultation fees and availability are shared transparently after enquiry.'
          : 'कोई अवास्तविक दावा या गारंटी नहीं; परामर्श शुल्क व समय आपकी पूछताछ के बाद साझा किया जाता है।',
    },
  ];

  return (
    <section
      id="trust-and-consultation-cards"
      className="relative py-10 lg:py-14 bg-[#F3EEE4] border-y border-[#E7DED0] z-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2">
            {t.trustStats.badge}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-vedic text-[#241B2F] tracking-tight text-balance">
            {t.trustStats.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#554961] mt-3 leading-relaxed">
            {t.trustStats.subtitle}
          </p>
        </div>

        {/* 4 Factual Introduction & Trust Cards (Zero Duplicate Service Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] p-5 sm:p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] flex items-center justify-center shrink-0">
                    {pillar.icon}
                  </div>
                  <span className="text-[11px] font-semibold text-[#8A671F] tracking-wide">
                    {pillar.kicker}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold font-vedic text-[#241B2F] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#554961] mt-2 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Focused Secondary Actions */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          {onNavigateAbout && (
            <button
              type="button"
              onClick={onNavigateAbout}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FFFFFF] hover:bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#5B3FA8] text-xs sm:text-sm font-bold text-[#3B246B] transition-colors cursor-pointer min-h-[44px]"
            >
              <span>{t.founder.readMoreBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#B88A2A]" />
            </button>
          )}
          {onNavigateKundli && (
            <button
              type="button"
              onClick={onNavigateKundli}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[44px]"
            >
              <Compass className="w-4 h-4 text-[#FFD97D]" />
              <span>{language === 'pa' ? 'ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ ਵੇਖੋ' : language === 'en' ? 'Explore Janam Kundli Analysis' : 'जन्म कुंडली विश्लेषण देखें'}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
