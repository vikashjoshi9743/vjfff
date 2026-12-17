import React from 'react';
import {
  FileText,
  Compass,
  CheckCircle2,
  Sparkles,
  Send,
  Clock,
  MessageCircle,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ConsultationSteps: React.FC = () => {
  const { language, t } = useLanguage();

  const steps =
    language === 'en'
      ? [
          {
            step: '01',
            iconName: 'Compass',
            title: 'Select Life Area',
            description: 'Choose from Love, Marriage, Career, Business, Kundli Analysis, or Vastu Consultation.',
          },
          {
            step: '02',
            iconName: 'FileText',
            title: 'Enter Birth Details',
            description: 'Share your name, birth date, birth time (or mark unknown), birth place, country, and question.',
          },
          {
            step: '03',
            iconName: 'Send',
            title: 'Review & Send on WhatsApp',
            description: 'Preview your formatted enquiry text locally and send it yourself using the WhatsApp button.',
          },
          {
            step: '04',
            iconName: 'Clock',
            title: 'Receive Fees & Availability',
            description: 'Pandit Sarwan Ji’s consultation fees and suitable available timings are shared after enquiry review.',
          },
          {
            step: '05',
            iconName: 'MessageCircle',
            title: '1-on-1 Personal Consultation',
            description: 'Connect privately on your scheduled phone or WhatsApp call in English, Hindi, or Punjabi.',
          },
          {
            step: '06',
            iconName: 'CheckCircle2',
            title: 'Chart Clarity & Sattvic Remedies',
            description: 'Understand your planetary transits clearly along with calm, practical Vedic guidance.',
          },
        ]
      : language === 'pa'
      ? [
          {
            step: '01',
            iconName: 'Compass',
            title: 'ਮੁੱਖ ਵਿਸ਼ਾ ਚੁਣੋ',
            description: 'ਪਿਆਰ, ਵਿਆਹ, ਕਰੀਅਰ, ਵਪਾਰ, ਕੁੰਡਲੀ ਜਾਂ ਵਾਸਤੂ ਵਿੱਚੋਂ ਆਪਣਾ ਵਿਸ਼ਾ ਚੁਣੋ।',
          },
          {
            step: '02',
            iconName: 'FileText',
            title: 'ਜਨਮ ਵੇਰਵੇ ਭਰੋ',
            description: 'ਨਾਮ, ਜਨਮ ਤਾਰੀਖ, ਸਮਾਂ (ਜਾਂ ਸਮਾਂ ਅਣਜਾਣ ਵਿਕਲਪ), ਜਨਮ ਸਥਾਨ, ਦੇਸ਼ ਤੇ ਆਪਣਾ ਸਵਾਲ ਲਿਖੋ।',
          },
          {
            step: '03',
            iconName: 'Send',
            title: 'WhatsApp ਸੁਨੇਹਾ ਭੇਜੋ',
            description: 'ਤਿਆਰ ਸੁਨੇਹੇ ਨੂੰ ਧਿਆਨ ਨਾਲ ਵੇਖੋ ਅਤੇ "Send on WhatsApp" ਬਟਨ ਰਾਹੀਂ ਖੁਦ ਭੇਜੋ।',
          },
          {
            step: '04',
            iconName: 'Clock',
            title: 'ਫੀਸ ਅਤੇ ਸਮੇਂ ਦੀ ਜਾਣਕਾਰੀ',
            description: 'ਤੁਹਾਡੀ ਬੇਨਤੀ ਤੋਂ ਬਾਅਦ ਸਲਾਹ ਫੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮੇਂ ਬਾਰੇ ਸਪਸ਼ਟ ਦੱਸਿਆ ਜਾਵੇਗਾ।',
          },
          {
            step: '05',
            iconName: 'MessageCircle',
            title: '1-on-1 ਨਿੱਜੀ ਗੱਲਬਾਤ',
            description: 'ਨਿਸ਼ਚਿਤ ਸਮੇਂ ਤੇ ਫ਼ੋਨ ਜਾਂ WhatsApp ਕਾਲ ਰਾਹੀਂ ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਜਾਂ ਪੰਜਾਬੀ ਵਿੱਚ ਸਲਾਹ ਲਓ।',
          },
          {
            step: '06',
            iconName: 'CheckCircle2',
            title: 'ਕੁੰਡਲੀ ਸਮਝ ਅਤੇ ਸਾਤਵਿਕ ਉਪਾਅ',
            description: 'ਗ੍ਰਹਿ-ਦਸ਼ਾ ਦਾ ਸਪਸ਼ਟ ਵੇਰਵਾ ਅਤੇ ਬਿਨਾਂ ਵਹਿਮ-ਭਰਮ ਦੇ ਸੌਖੇ ਵੈਦਿਕ ਉਪਾਅ ਪ੍ਰਾਪਤ ਕਰੋ।',
          },
        ]
      : [
          {
            step: '01',
            iconName: 'Compass',
            title: 'विषय या श्रेणी चुनें',
            description: 'प्रेम, विवाह, करियर, व्यापार, कुंडली या वास्तु में से अपना मुख्य विषय चुनें।',
          },
          {
            step: '02',
            iconName: 'FileText',
            title: 'जन्म विवरण भरें',
            description: 'नाम, जन्म तिथि, जन्म समय (या अज्ञात विकल्प), स्थान, देश व अपनी समस्या लिखें।',
          },
          {
            step: '03',
            iconName: 'Send',
            title: 'WhatsApp पर संदेश भेजें',
            description: 'तैयार संदेश की समीक्षा करें और स्वयं "Send on WhatsApp" बटन से भेजें।',
          },
          {
            step: '04',
            iconName: 'Clock',
            title: 'परामर्श शुल्क व उपलब्ध समय',
            description: 'आपके प्रश्न की समीक्षा के बाद परामर्श शुल्क और उपलब्ध समय की जानकारी साझा की जाएगी।',
          },
          {
            step: '05',
            iconName: 'MessageCircle',
            title: 'व्यक्तिगत 1-on-1 परामर्श',
            description: 'निर्धारित समय पर फोन या WhatsApp कॉल से हिंदी, अंग्रेज़ी या पंजाबी में बात करें।',
          },
          {
            step: '06',
            iconName: 'CheckCircle2',
            title: 'कुंडली निष्कर्ष व सात्विक उपाय',
            description: 'ग्रह-दशा की स्पष्ट समझ और बिना भय या अंधविश्वास के सरल वैदिक मार्गदर्शन पाएं।',
          },
        ];

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#5B3FA8]" />;
      case 'Send':
        return <Send className="w-5 h-5 text-[#15803D]" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#B88A2A]" />;
      case 'MessageCircle':
        return <MessageCircle className="w-5 h-5 text-[#5B3FA8]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-[#15803D]" />;
      case 'Compass':
      default:
        return <Compass className="w-5 h-5 text-[#B88A2A]" />;
    }
  };

  return (
    <section id="consultation-steps" className="relative py-12 lg:py-16 bg-[#F3EEE4] border-b border-[#E7DED0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{t.steps.badge}</span>
          </p>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight text-balance">
            {t.steps.headingStart}{' '}
            <span className="gold-gradient-text">{t.steps.headingHighlight}</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#554961]">
            {t.steps.subtitle}
          </p>
        </div>

        {/* 6 Connected Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {steps.map((step) => (
            <div
              key={step.step}
              id={`step-item-${step.step}`}
              className="flex flex-col items-start text-left p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs"
            >
              <div className="flex items-center justify-between w-full mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#D8B45A]/50 flex items-center justify-center shrink-0">
                  {getStepIcon(step.iconName)}
                </div>
                <span className="text-sm font-cinzel font-bold text-[#8A671F] tabular-nums">
                  {step.step}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold font-vedic text-[#241B2F]">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#554961] mt-2 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Transparent Pricing & Availability Banner */}
        <div className="mt-8 max-w-3xl mx-auto rounded-xl bg-[#FFFFFF] border border-[#D8B45A]/70 px-5 py-3.5 flex items-center justify-center gap-2.5 text-center shadow-xs">
          <Info className="w-4 h-4 text-[#B88A2A] shrink-0" />
          <p className="text-xs sm:text-sm font-semibold text-[#3B246B]">
            {t.steps.feeBanner}
          </p>
        </div>
      </div>
    </section>
  );
};
