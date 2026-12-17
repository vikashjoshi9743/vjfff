import React, { useState } from 'react';
import {
  Sparkles,
  Compass,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  ArrowRight,
  Sun,
  Moon,
  Star,
  Info,
  Calendar,
  Flame,
  Droplets,
  Wind,
  Mountain
} from 'lucide-react';
import { RASHIS_DATA } from '../components/RashiVisuals';
import { PANDIT_INFO } from '../data/astrologyData';
import { PAGE_BANNERS } from '../data/bannerVisuals';
import { PageBanner } from '../components/PageBanner';

interface RashifalPageProps {
  onOpenConsultation: (topicOrServiceName?: string) => void;
  onNavigateHome: () => void;
}

interface RashiDetail {
  id: string;
  name: string;
  nameEn: string;
  rulingPlanet: string;
  element: string;
  qualities: string;
  luckyColor: string;
  guidanceText: string;
}

const RASHIS_EXTENDED: Record<string, RashiDetail> = {
  mesh: {
    id: 'mesh',
    name: 'मेष (Aries)',
    nameEn: 'Aries',
    rulingPlanet: 'मंगल (Mars)',
    element: 'अग्नि (Fire)',
    qualities: 'साहस, नेतृत्व, ऊर्जा व स्पष्टवादिता',
    luckyColor: 'लाल / गहरा नारंगी',
    guidanceText: 'मंगल के प्रभाव से ऊर्जा में वृद्धि रहती है। महत्वपूर्ण कार्यों में धैर्य और वाणी पर संयम रखने से कार्य सिद्ध होते हैं।',
  },
  vrishabh: {
    id: 'vrishabh',
    name: 'वृषभ (Taurus)',
    nameEn: 'Taurus',
    rulingPlanet: 'शुक्र (Venus)',
    element: 'पृथ्वी (Earth)',
    qualities: 'धैर्य, स्थिरता, कला व सौंदर्य प्रेम',
    luckyColor: 'सफेद / चमकीला गुलाबी',
    guidanceText: 'शुक्र के शुभ प्रभाव से आर्थिक व भौतिक सुखों में स्थिरता आती है। वित्तीय निर्णयों में सोच-समझकर कदम बढ़ाएं।',
  },
  mithun: {
    id: 'mithun',
    name: 'मिथुन (Gemini)',
    nameEn: 'Gemini',
    rulingPlanet: 'बुध (Mercury)',
    element: 'वायु (Air)',
    qualities: 'संवाद, बुद्धिमत्ता, जिज्ञासा व बहुमुखी प्रतिभा',
    luckyColor: 'हरा / हल्का पीला',
    guidanceText: 'बुध ग्रह आपकी बौद्धिक क्षमता को बल प्रदान करता है। नए संपर्कों और व्यापारिक योजनाओं में अनुकूलता प्राप्त होती है।',
  },
  kark: {
    id: 'kark',
    name: 'कर्क (Cancer)',
    nameEn: 'Cancer',
    rulingPlanet: 'चंद्रमा (Moon)',
    element: 'जल (Water)',
    qualities: 'संवेदनशीलता, मातृत्व भाव, अंतर्ज्ञान व निष्ठा',
    luckyColor: 'चांदी / दूधिया सफेद',
    guidanceText: 'चंद्रमा के प्रभाव से मन की स्थिति में परिवर्तन आते हैं। ध्यान, शिव उपासना और सकारात्मक सोच मानसिक शांति देती है।',
  },
  singh: {
    id: 'singh',
    name: 'सिंह (Leo)',
    nameEn: 'Leo',
    rulingPlanet: 'सूर्य (Sun)',
    element: 'अग्नि (Fire)',
    qualities: 'आत्मविश्वास, तेज, उदारता व नेतृत्व क्षमता',
    luckyColor: 'सुनहरा / केसरिया',
    guidanceText: 'सूर्य देव के प्रभाव से मान-सम्मान व प्रशासनिक कार्यों में सफलता मिलती है। अहंकार से बचकर चलना हितकर है।',
  },
  kanya: {
    id: 'kanya',
    name: 'कन्या (Virgo)',
    nameEn: 'Virgo',
    rulingPlanet: 'बुध (Mercury)',
    element: 'पृथ्वी (Earth)',
    qualities: 'विश्लेषण, अनुशासन, सेवा भाव व परिश्रमी स्वभाव',
    luckyColor: 'गहरा हरा / धानी',
    guidanceText: 'बुध के प्रभाव से कार्यक्षेत्र में बारीकियों पर पकड़ मजबूत होती है। स्वास्थ्य और खान-पान का विशेष ध्यान रखें।',
  },
  tula: {
    id: 'tula',
    name: 'तुला (Libra)',
    nameEn: 'Libra',
    rulingPlanet: 'शुक्र (Venus)',
    element: 'वायु (Air)',
    qualities: 'संतुलन, न्यायप्रियता, सौहार्द व साझेदारी',
    luckyColor: 'हल्का नीला / सफेद',
    guidanceText: 'शुक्र देव संबंधों में मधुरता और संतुलन की प्रेरणा देते हैं। साझेदारी व वैवाहिक जीवन में तालमेल बनाए रखें।',
  },
  vrishchik: {
    id: 'vrishchik',
    name: 'वृश्चिक (Scorpio)',
    nameEn: 'Scorpio',
    rulingPlanet: 'मंगल (Mars) / केतु',
    element: 'जल (Water)',
    qualities: 'गंभीरता, दृढ़ संकल्प, रहस्यमय दृष्टि व निष्ठा',
    luckyColor: 'मरून / गहरा लाल',
    guidanceText: 'मंगल की ऊर्जा से गूढ़ ज्ञान व कठिन परिस्थितियों में भी विजय मिलती है। क्रोध व तनाव से दूर रहना लाभदायक है।',
  },
  dhanu: {
    id: 'dhanu',
    name: 'धनु (Sagittarius)',
    nameEn: 'Sagittarius',
    rulingPlanet: 'बृहस्पति (Jupiter)',
    element: 'अग्नि (Fire)',
    qualities: 'ज्ञान, धार्मिकता, आशावादिता व उच्च आदर्श',
    luckyColor: 'पीला / स्वर्णिम',
    guidanceText: 'गुरु बृहस्पति के आशीष से ज्ञान, शिक्षा और मार्गदर्शन के क्षेत्रों में विशेष प्रगति के योग बनते हैं।',
  },
  makar: {
    id: 'makar',
    name: 'मकर (Capricorn)',
    nameEn: 'Capricorn',
    rulingPlanet: 'शनि (Saturn)',
    element: 'पृथ्वी (Earth)',
    qualities: 'कठिन परिश्रम, अनुशासन, व्यावहारिकता व धैर्य',
    luckyColor: 'गहरा नीला / काला',
    guidanceText: 'शनि देव कर्म के अनुसार फल प्रदान करते हैं। निरंतर प्रयास और धर्मपूर्वक आचरण से दीर्घकालिक सफलता मिलती है।',
  },
  kumbh: {
    id: 'kumbh',
    name: 'कुंभ (Aquarius)',
    nameEn: 'Aquarius',
    rulingPlanet: 'शनि (Saturn) / राहु',
    element: 'वायु (Air)',
    qualities: 'दूरदर्शिता, समाज कल्याण, नवीन विचार व स्वतंत्रता',
    luckyColor: 'आसमानी / गहरा स्लेटी',
    guidanceText: 'शनि के प्रभाव से दूरगामी योजनाओं में सफलता मिलती है। रचनात्मक विचारों को धरातल पर उतारने का प्रयास करें।',
  },
  meen: {
    id: 'meen',
    name: 'मीन (Pisces)',
    nameEn: 'Pisces',
    rulingPlanet: 'बृहस्पति (Jupiter)',
    element: 'जल (Water)',
    qualities: 'आध्यात्मिकता, करुणा, कल्पनाशीलता व उदारता',
    luckyColor: 'हल्दी पीला / केसरिया',
    guidanceText: 'गुरु बृहस्पति के प्रभाव से आंतरिक शांति और भक्ति भाव में वृद्धि होती है। दान-पुण्य व सात्विक मार्ग सुखद रहेगा।',
  },
};

export const RashifalPage: React.FC<RashifalPageProps> = ({
  onOpenConsultation,
  onNavigateHome,
}) => {
  const [selectedRashiId, setSelectedRashiId] = useState<string>('mesh');

  const activeRashiData = RASHIS_EXTENDED[selectedRashiId] || RASHIS_EXTENDED.mesh;
  const activeRashiVisual = RASHIS_DATA.find((r) => r.id === selectedRashiId) || RASHIS_DATA[0];
  const ActiveSvg = activeRashiVisual.SvgIcon;

  return (
    <div id="rashifal-page-root" className="w-full bg-[#FAF8F3] text-[#241B2F] pb-16">
      
      {/* 0. Premium HD Cosmic Astrology Banner */}
      <PageBanner
        id="rashifal-page-banner"
        image={PAGE_BANNERS.rashifal.image}
        images={PAGE_BANNERS.rashifal.images}
        badge={PAGE_BANNERS.rashifal.badge}
        title={PAGE_BANNERS.rashifal.title}
        subtitle={PAGE_BANNERS.rashifal.subtitle}
        englishTitle={PAGE_BANNERS.rashifal.englishTitle}
        description={PAGE_BANNERS.rashifal.description}
        objectPosition={PAGE_BANNERS.rashifal.objectPosition}
        breadcrumbs={[
          { label: 'Home', onClick: onNavigateHome },
          { label: 'वैदिक राशिफल (Rashifal)', isActive: true },
        ]}
      />

      {/* Spacing before rashi selector */}
      <div className="pt-8 sm:pt-12" />

      {/* 2. 12 Rashis Selector Bar (Horizontally scrollable on mobile) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center md:flex-wrap md:justify-center gap-2.5 overflow-x-auto pb-4 pt-1 scrollbar-none no-scrollbar justify-start">
          {RASHIS_DATA.map((rashi) => {
            const isSelected = selectedRashiId === rashi.id;
            const SvgIcon = rashi.SvgIcon;
            return (
              <button
                key={rashi.id}
                onClick={() => setSelectedRashiId(rashi.id)}
                className={`flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-2xl border transition-all duration-200 cursor-pointer min-w-[76px] sm:min-w-[84px] shrink-0 ${
                  isSelected
                    ? 'bg-[#5B3FA8] text-white border-[#5B3FA8] shadow-md shadow-[#5B3FA8]/20 scale-105'
                    : 'bg-[#FFFFFF] text-[#241B2F] border-[#E7DED0] hover:border-[#D8B45A] hover:bg-[#FAF8F3]'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${
                    isSelected ? 'bg-white/20 text-[#D8B45A]' : 'bg-[#F3EEE4] text-[#5B3FA8]'
                  }`}
                >
                  <SvgIcon className="w-4 h-4" />
                </div>
                <span className="font-vedic font-bold text-xs sm:text-sm">{rashi.name}</span>
                <span className={`text-[10px] uppercase font-cinzel ${isSelected ? 'text-[#FAF8F3]/80' : 'text-[#6F6578]'}`}>
                  {rashi.id}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Selected Rashi Spotlight Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-[#FFFFFF] rounded-3xl border-2 border-[#D8B45A]/70 p-6 sm:p-10 shadow-lg shadow-[#5B3FA8]/5">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
            
            {/* Rashi Emblem Badge */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-[#F3EEE4] via-[#FFFFFF] to-[#FAF8F3] border-2 border-[#D8B45A] flex items-center justify-center text-[#5B3FA8] shadow-md shrink-0">
              <ActiveSvg className="w-12 h-12 sm:w-14 sm:h-14" />
            </div>

            {/* Rashi Details */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
                  {activeRashiData.name}
                </h2>
                <span className="px-3 py-1 rounded-full bg-[#F3EEE4] text-xs font-bold text-[#5B3FA8] border border-[#D8B45A]/40 font-cinzel">
                  {activeRashiData.element}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-xs sm:text-sm text-[#241B2F]">
                <div className="p-3 bg-[#FAF8F3] rounded-xl border border-[#E7DED0]">
                  <span className="text-[#6F6578] block text-[11px]">स्वामी ग्रह (Ruling Planet):</span>
                  <span className="font-bold text-[#3B246B] font-vedic text-sm">{activeRashiData.rulingPlanet}</span>
                </div>

                <div className="p-3 bg-[#FAF8F3] rounded-xl border border-[#E7DED0]">
                  <span className="text-[#6F6578] block text-[11px]">शुभ रंग (Lucky Color):</span>
                  <span className="font-bold text-[#3B246B] font-vedic text-sm">{activeRashiData.luckyColor}</span>
                </div>
              </div>

              <div className="mb-4">
                <span className="text-xs font-bold text-[#B88A2A] uppercase tracking-wider block mb-1">
                  मूल गुण एवं स्वभाव (Key Characteristics):
                </span>
                <p className="text-xs sm:text-sm text-[#6F6578] leading-relaxed">
                  {activeRashiData.qualities}
                </p>
              </div>

              <div className="p-4 bg-[#F3EEE4]/70 rounded-2xl border border-[#D8B45A]/50 mb-6">
                <span className="text-xs font-bold text-[#5B3FA8] flex items-center gap-1.5 mb-1 font-vedic">
                  <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
                  ज्योतिषीय दृष्टि एवं मार्गदर्शन
                </span>
                <p className="text-xs sm:text-sm text-[#241B2F] leading-relaxed">
                  {activeRashiData.guidanceText}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => onOpenConsultation('kundli-grah-dosh')}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer min-h-[44px]"
                >
                  इस राशि की कुंडली दिखाएं
                </button>

                <a
                  href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
                    `🙏 प्रणाम पंडित जी, मेरी राशि "${activeRashiData.name}" है। मुझे राशिफल व कुंडली पर मार्गदर्शन चाहिए।`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#15803D] hover:bg-[#22C55E]/20 text-xs font-bold transition-colors min-h-[44px]"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp पर पूछें</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Moon Sign vs Sun Sign Educational Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#B88A2A] uppercase tracking-widest font-cinzel">
              VEDIC ASTROLOGY INSIGHT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F] mt-1">
              चंद्र राशि (Moon Sign) बनाम सूर्य राशि (Sun Sign)
            </h2>
            <p className="text-xs sm:text-sm text-[#6F6578] mt-2">
              वैदिक ज्योतिष में चंद्र राशि को सर्वाधिक प्राथमिकता क्यों दी जाती है?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FAF8F3] p-6 rounded-2xl border border-[#E7DED0]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FA8] text-white flex items-center justify-center">
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-vedic font-bold text-base text-[#241B2F]">वैदिक चंद्र राशि (Moon Sign)</h3>
                  <span className="text-[11px] text-[#B88A2A] font-semibold">मन, भावनाएं एवं सटीक दशा काल</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#6F6578] leading-relaxed">
                वैदिक ज्योतिष के अनुसार जन्म के समय चंद्रमा जिस राशि और नक्षत्र में स्थित होता है, वह आपकी वास्तविक राशि होती है। विंशोत्तरी दशा, गोचर और मानसिक वृत्तियों का अध्ययन चंद्र राशि से ही किया जाता है।
              </p>
            </div>

            <div className="bg-[#FAF8F3] p-6 rounded-2xl border border-[#E7DED0]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#D8B45A] text-[#241B2F] flex items-center justify-center">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-vedic font-bold text-base text-[#241B2F]">पाश्चात्य सूर्य राशि (Sun Sign)</h3>
                  <span className="text-[11px] text-[#6F6578] font-semibold">जन्म माह आधारित सामान्य गणना</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#6F6578] leading-relaxed">
                पश्चिमी ज्योतिष में केवल जन्म दिनांक के आधार पर सूर्य की स्थिति देखी जाती है। यह एक माह तक एक ही रहती है, जिससे सूक्ष्म व व्यक्तिगत फलकथन की सटीकता कम हो जाती है।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom Direct CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#3B246B] via-[#4A308E] to-[#241B2F] text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-[#F5D77A] tracking-widest uppercase font-cinzel">
              PERSONALIZED HOROSCOPE • HARIDWAR
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-vedic mt-2 mb-4 leading-tight">
              सामान्य राशिफल की जगह अपनी व्यक्तिगत कुंडली जानें
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F3]/80 leading-relaxed mb-8">
              हर व्यक्ति की जन्म कुंडली विशिष्ट होती है। हरिद्वार से पंडित सरवन जी द्वारा अपनी सटीक दशा व उपाय प्राप्त करें।
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onOpenConsultation('kundli-grah-dosh')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#D8B45A] hover:bg-[#C5A045] text-[#241B2F] font-bold text-sm shadow-md transition-all cursor-pointer min-h-[44px]"
              >
                व्यक्तिगत परामर्श लें (Book Consultation)
              </button>

              <a
                href={PANDIT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-all min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp ({PANDIT_INFO.phone})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
