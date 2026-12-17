import React from 'react';
import { Clock, UserCheck, BookOpen, Lock, MessageCircle, Sparkles, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const WhyChooseUs: React.FC = () => {
  const { language, t } = useLanguage();

  const points = [
    {
      icon: <Clock className="w-5 h-5 text-[#5B3FA8]" />,
      tag: language === 'pa' ? 'ਹਰਿਦੁਆਰ ਪਰੰਪਰਾ' : language === 'en' ? 'Haridwar Tradition' : 'हरिद्वार परंपरा',
      title: language === 'pa' ? 'ਵੈਦਿਕ ਅਨੁਭਵ' : language === 'en' ? 'Vedic Experience' : 'वैदिक अनुभव',
      description:
        language === 'pa'
          ? 'ਪਰੰਪਰਾਗਤ ਪਰਾਸ਼ਰੀ ਜੋਤਿਸ਼ ਅਤੇ ਗ੍ਰਹਿ ਦਸ਼ਾ ਅਧਿਐਨ ਤੇ ਆਧਾਰਿਤ 30+ ਸਾਲਾਂ ਦਾ ਅਭਿਆਸ।'
          : language === 'en'
          ? 'Over 30 years of practice rooted in traditional Parashari Jyotish and planetary cycle reading.'
          : 'पारंपरिक पाराशरी ज्योतिष एवं ग्रह दशा अध्ययन पर आधारित 30+ वर्षों का अनुभव।',
    },
    {
      icon: <UserCheck className="w-5 h-5 text-[#B88A2A]" />,
      tag: '1-on-1 Focus',
      title: language === 'pa' ? 'ਨਿੱਜੀ ਅਧਿਐਨ' : language === 'en' ? 'Personalized Study' : 'व्यक्तिगत अध्ययन',
      description:
        language === 'pa'
          ? 'ਤਿਆਰ ਕੀਤੇ ਕੰਪਿਊਟਰ ਰਿਪੋਰਟ ਦੀ ਥਾਂ ਤੁਹਾਡੇ ਸਵਾਲ ਅਤੇ ਜਨਮ ਕੁੰਡਲੀ ਅਨੁਸਾਰ ਵਿਅਕਤੀਗਤ ਵਿਚਾਰ।'
          : language === 'en'
          ? 'Individual attention to your specific birth chart, current Dasha period, and practical concerns.'
          : 'सामान्य ऑटो-रिपोर्ट के बजाय आपकी कुंडली, दशा और प्रश्न का व्यक्तिगत अध्ययन।',
    },
    {
      icon: <BookOpen className="w-5 h-5 text-[#5B3FA8]" />,
      tag: language === 'pa' ? 'ਕੋਈ ਝੂਠੇ ਦਾਅਵੇ ਨਹੀਂ' : language === 'en' ? 'No Unrealistic Claims' : 'बिना अवास्तविक दावों के',
      title: language === 'pa' ? 'ਨੈਤਿਕ ਵੈਦਿਕ ਸਲਾਹ' : language === 'en' ? 'Ethical Vedic Guidance' : 'नैतिक एवं सात्विक परामर्श',
      description:
        language === 'pa'
          ? 'ਬਿਨਾਂ ਕਿਸੇ ਡਰ, ਵਹਿਮ ਜਾਂ ਗਾਰੰਟੀ ਦੇ ਝੂਠੇ ਵਾਅਦਿਆਂ ਦੇ ਸਾਤਵਿਕ ਅਤੇ ਸਪਸ਼ਟ ਉਪਾਅ।'
          : language === 'en'
          ? 'Calm, realistic guidance and sattvic remedies without fear tactics or guaranteed result claims.'
          : 'बिना भय, अंधविश्वास या किसी अवास्तविक गारंटी के शांत, स्पष्ट एवं सात्विक मार्गदर्शन।',
    },
    {
      icon: <Lock className="w-5 h-5 text-[#B88A2A]" />,
      tag: language === 'pa' ? 'ਨਿੱਜੀ ਸੁਰੱਖਿਆ' : language === 'en' ? 'Private Handling' : 'गोपनीय जानकारी',
      title: language === 'pa' ? 'ਗੁਪਤ ਰੱਖ-ਰਖਾਅ' : language === 'en' ? 'Confidential Handling' : 'व्यक्तिगत गोपनीयता',
      description:
        language === 'pa'
          ? 'ਤੁਹਾਡਾ ਜਨਮ ਵੇਰਵਾ ਅਤੇ ਸਵਾਲ ਕਿਸੇ ਤੀਜੇ ਵਿਅਕਤੀ ਨਾਲ ਸਾਂਝੇ ਨਹੀਂ ਕੀਤੇ ਜਾਂਦੇ।'
          : language === 'en'
          ? 'Your birth details, phone number, and personal questions are used strictly for your consultation.'
          : 'आपकी जन्म जानकारी एवं व्यक्तिगत विषय किसी तीसरे पक्ष के साथ साझा नहीं किए जाते।',
    },
    {
      icon: <MessageCircle className="w-5 h-5 text-[#15803D]" />,
      tag: 'EN · HI · PA',
      title: language === 'pa' ? 'ਤਿੰਨ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਸਪਸ਼ਟਤਾ' : language === 'en' ? 'Multilingual Clarity' : 'तीन भाषाओं में स्पष्ट संवाद',
      description:
        language === 'pa'
          ? 'ਤੁਸੀਂ ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਜਾਂ ਪੰਜਾਬੀ ਵਿੱਚ ਆਰਾਮ ਨਾਲ ਫ਼ੋਨ ਜਾਂ WhatsApp ਤੇ ਗੱਲ ਕਰ ਸਕਦੇ ਹੋ।'
          : language === 'en'
          ? 'Speak comfortably in English, Hindi, or Punjabi from anywhere in India or abroad.'
          : 'भारत और विदेश से अंग्रेज़ी, हिंदी या पंजाबी भाषा में सहज और स्पष्ट संवाद सुविधा।',
    },
  ];

  return (
    <section id="why-us" className="relative py-12 lg:py-16 bg-[#FAF8F3] border-b border-[#E7DED0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{t.whyUs.badge}</span>
          </p>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight text-balance">
            {t.whyUs.headingStart}{' '}
            <span className="gold-gradient-text">{t.whyUs.headingHighlight}</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#554961]">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* 5 Ethical Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {points.map((item, idx) => (
            <div
              key={item.title}
              id={`why-point-${idx + 1}`}
              className={`p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs flex flex-col justify-between ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-cinzel font-bold text-[#8A671F] tracking-wide">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold font-vedic text-[#241B2F]">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#554961] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E7DED0] flex items-center gap-1.5 text-xs text-[#15803D] font-semibold">
                <CheckCircle className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                <span>{t.whyUs.verifiedLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
