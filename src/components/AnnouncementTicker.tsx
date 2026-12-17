import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TickerItem {
  icon: string;
  badge?: string;
  title: string;
  desc: string;
}

const TICKER_ITEMS: TickerItem[] = [
  {
    icon: '🔱',
    badge: 'स्वागतम्',
    title: 'पंडित सरवन जी (हरिद्वार)',
    desc: 'में आपका हार्दिक स्वागत है। 30+ वर्षों का प्रामाणिक वैदिक अनुभव।',
  },
  {
    icon: '❤️',
    badge: 'प्रेम व विवाह',
    title: 'लव प्रॉब्लम व विवाह परामर्श',
    desc: 'रिलेशनशिप मार्गदर्शन, कुंडली मिलान एवं दांपत्य सुख हेतु शास्त्रीय समाधान।',
  },
  {
    icon: '💼',
    badge: 'करियर',
    title: 'नौकरी, व्यापार व प्रमोशन',
    desc: 'करियर में आ रही बाधाएं, व्यवसाय में वृद्धि और सही दिशा का ज्ञान।',
  },
  {
    icon: '🕉️',
    badge: 'कुंडली',
    title: 'संपूर्ण जन्म कुंडली विश्लेषण',
    desc: 'ग्रह-गोचर, दशा-महादशा, कालसर्प व मांगलिक दोष का सटीक अध्ययन।',
  },
  {
    icon: '🏡',
    badge: 'वास्तु',
    title: 'गृह एवं व्यापारिक वास्तु',
    desc: 'बिना तोड़-फोड़ सरल वास्तु उपाय जिससे घर और दुकान में सुख-समृद्धि आए।',
  },
  {
    icon: '✈️',
    badge: 'विदेश योग',
    title: 'विदेश यात्रा एवं वीज़ा परामर्श',
    desc: 'कुंडली के 9वें व 12वें भाव के आधार पर विदेश जाने के योग की जांच।',
  },
  {
    icon: '👶',
    badge: 'पारिवारिक सुख',
    title: 'संतान एवं पारिवारिक मार्गदर्शन',
    desc: 'संतान प्राप्ति में बाधा निवारण एवं पारिवारिक शांति के विशेष वैदिक उपाय।',
  },
  {
    icon: '💰',
    badge: 'धन-समृद्धि',
    title: 'आर्थिक स्थिरता एवं धन वृद्धि',
    desc: 'अटके हुए धन की प्राप्ति और कर्ज मुक्ति के लिए पारंपरिक मार्गदर्शन।',
  },
];

export const AnnouncementTicker: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const { t } = useLanguage();

  const renderTickerList = (keyPrefix: string, isAriaHidden = false) => (
    <div
      className="inline-flex items-center shrink-0"
      aria-hidden={isAriaHidden}
    >
      {t.ticker.items.map((item, idx) => (
        <div
          key={`${keyPrefix}-${idx}`}
          className="inline-flex items-center gap-2 px-5 sm:px-7 text-xs sm:text-sm text-[#FAF8F3]"
        >
          {/* Spiritual Icon */}
          <span className="text-sm sm:text-base select-none shrink-0" aria-hidden="true">
            {item.icon}
          </span>

          {/* Badge */}
          {item.badge && (
            <span className="px-2 py-0.5 rounded-full bg-[#D8B45A]/20 border border-[#D8B45A]/50 text-[10px] font-bold text-[#FFDE82] uppercase tracking-wider shrink-0 select-none">
              {item.badge}
            </span>
          )}

          {/* Bold Highlighted Title */}
          <span className="font-bold text-[#FFFFFF] select-none shrink-0 font-vedic tracking-normal">
            {item.title}:
          </span>

          {/* Description */}
          <span className="text-[#FAF8F3]/85 select-none shrink-0 font-normal">
            {item.desc}
          </span>

          {/* Subtle Golden Separator */}
          <span className="pl-5 sm:pl-7 text-[#D8B45A]/70 select-none shrink-0 text-xs" aria-hidden="true">
            ✦
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      id="global-announcement-ticker"
      className="w-full bg-[#2E1853] border-b border-[#D8B45A]/30 text-white select-none overflow-hidden h-[40px] sm:h-[44px] flex items-center relative z-30 box-border"
      role="region"
      aria-label={t.ticker.regionAria}
    >
      {/* 1. Stationary Fixed Left Label */}
      <div className="flex-shrink-0 z-20 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 h-full bg-[#200F3E] border-r border-[#D8B45A]/35">
        <span className="text-[#FFDE82] text-sm select-none font-bold" aria-hidden="true">
          ॐ
        </span>
        <span className="text-[#D8B45A] font-vedic font-bold text-xs tracking-wider whitespace-nowrap">
          {t.ticker.label}
        </span>
      </div>

      {/* 2. Clipped Scrolling Viewport with Smooth GPU Track */}
      <div
        className="flex-1 overflow-hidden relative h-full flex items-center cursor-pointer"
        title={t.ticker.hoverHint}
      >
        {/* Continuous Marquee Track */}
        <div
          className="ticker-track-animate flex items-center whitespace-nowrap"
          style={{ animationPlayState: isPaused ? 'paused' : undefined }}
        >
          {/* Primary Copy */}
          {renderTickerList('primary')}

          {/* Secondary Identical Copy for 100% Seamless, Gapless Loop */}
          {renderTickerList('duplicate', true)}
        </div>
      </div>

      {/* 3. Pause / Play Control Button (For absolute user readability convenience) */}
      <div className="flex-shrink-0 z-20 flex items-center gap-1 px-2.5 sm:px-3 h-full bg-[#200F3E] border-l border-[#D8B45A]/40 shadow-sm">
        <button
          type="button"
          onClick={() => setIsPaused(!isPaused)}
          className="p-1 sm:px-2 sm:py-1 rounded-md bg-[#3B246B] hover:bg-[#4E2D8B] text-[#D8B45A] hover:text-[#FFF] border border-[#D8B45A]/40 transition-colors flex items-center gap-1 cursor-pointer text-[11px] font-medium"
          aria-label={isPaused ? t.ticker.playAria : t.ticker.pauseAria}
          title={isPaused ? t.ticker.playAria : t.ticker.pauseAria}
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3 fill-current" />
              <span className="hidden md:inline">{t.ticker.play}</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3 fill-current" />
              <span className="hidden md:inline">{t.ticker.pause}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
