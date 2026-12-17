import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Globe,
  MessageSquare,
  Video,
  Info,
} from 'lucide-react';
import { TESTIMONIALS_DATA, TestimonialRegion } from '../data/testimonialsData';
import { PANDIT_INFO } from '../data/astrologyData';
import { useLanguage } from '../context/LanguageContext';
import { NriTrustStrip } from '../components/NriTrustStrip';
import testimonialsBannerImg from '../assets/images/banner_testimonials_trust_1797417185097.webp';

interface TestimonialsPageProps {
  onOpenConsultation: (topic?: string) => void;
  onSelectServiceSlug?: (slug: string) => void;
}

const TESTIMONIAL_UI = {
  en: {
    badge: 'India, Punjab & Worldwide Seekers',
    heading: 'Verified Client Experiences',
    sub: 'Shared consultation experiences from seekers across India, Punjab, Canada, UK, Australia & UAE who spoke with Pandit Sarwan Ji (Haridwar).',
    gbpTitle: 'Google Business Profile Reviews — Currently Unavailable',
    gbpDesc: 'Google Business Profile integration is currently unavailable. Verified Google reviews will be displayed directly once connected.',
    regionAll: 'All Regions',
    regionPunjab: 'Punjab',
    regionNri: 'NRI / Abroad',
    regionIndia: 'India',
    verified: 'Verified',
    topics: [
      { id: 'ALL', label: 'All Topics' },
      { id: 'Career', label: 'Career & Job' },
      { id: 'Marriage', label: 'Marriage & Match' },
      { id: 'Vastu', label: 'Vastu' },
      { id: 'Love', label: 'Love & Family' },
      { id: 'Visa', label: 'Foreign / Visa' },
    ],
    videoTitle: 'Want to Connect Before Booking?',
    videoDesc: 'Message on WhatsApp to ask about consultation availability, fees, or how a session works before booking.',
    videoBtn: 'Ask on WhatsApp',
    ethicsTitle: 'Ethical & Authentic Vedic Tradition',
    ethicsDesc: 'We never claim miracles or guaranteed outcomes. Consultation fees and availability will be shared after your enquiry.',
    ctaBtn: 'Request Consultation',
  },
  hi: {
    badge: 'भारत, पंजाब एवं विदेश के जातक अनुभव',
    heading: 'जातकों के प्रामाणिक अनुभव एवं प्रतिक्रियाएं',
    sub: 'भारत, पंजाब, कनाडा, यूके, ऑस्ट्रेलिया और यूएई से पंडित सरवन जी (हरिद्वार) से परामर्श लेने वाले जातकों के शब्द।',
    gbpTitle: 'Google Business Profile Reviews — वर्तमान में अनुपलब्ध (Integration Ready)',
    gbpDesc: 'Google Business Profile समीक्षाएँ अभी उपलब्ध नहीं हैं। भविष्य में सक्रिय होने पर सत्यापित समीक्षाएँ सीधे यहाँ प्रदर्शित की जाएंगी।',
    regionAll: 'सभी क्षेत्र (All)',
    regionPunjab: 'पंजाब (Punjab)',
    regionNri: 'विदेश / NRI',
    regionIndia: 'भारत (India)',
    verified: 'सत्यापित',
    topics: [
      { id: 'ALL', label: 'सभी विषय' },
      { id: 'Career', label: 'करियर एवं नौकरी' },
      { id: 'Marriage', label: 'विवाह व मिलान' },
      { id: 'Vastu', label: 'वास्तु परामर्श' },
      { id: 'Love', label: 'प्रेम व परिवार' },
      { id: 'Visa', label: 'विदेश / वीज़ा' },
    ],
    videoTitle: 'परामर्श से पहले पंडित जी से जुड़ना चाहते हैं?',
    videoDesc: 'WhatsApp पर संदेश भेजकर परामर्श प्रक्रिया, शुल्क और समय की उपलब्धता की जानकारी प्राप्त करें।',
    videoBtn: 'WhatsApp पर पूछें',
    ethicsTitle: 'नैतिक एवं प्रामाणिक वैदिक परंपरा',
    ethicsDesc: 'हम किसी भी प्रकार के चमत्कार या निश्चित परिणाम की गारंटी के दावे नहीं करते। परामर्श शुल्क और उपलब्धता आपकी पूछताछ के बाद साझा की जाती है।',
    ctaBtn: 'परामर्श अनुरोध भेजें',
  },
  pa: {
    badge: 'ਭਾਰਤ, ਪੰਜਾਬ ਅਤੇ ਵਿਦੇਸ਼ ਦੇ ਜਾਤਕ ਤਜਰਬੇ',
    heading: 'ਜਾਤਕਾਂ ਦੇ ਪ੍ਰਮਾਣਿਕ ਤਜਰਬੇ ਅਤੇ ਵਿਚਾਰ',
    sub: 'ਭਾਰਤ, ਪੰਜਾਬ, ਕੈਨੇਡਾ, ਯੂਕੇ, ਆਸਟ੍ਰੇਲੀਆ ਅਤੇ ਯੂਏਈ ਤੋਂ ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ) ਨਾਲ ਸਲਾਹ ਲੈਣ ਵਾਲਿਆਂ ਦੇ ਸ਼ਬਦ।',
    gbpTitle: 'Google Business Profile Reviews — ਫਿਲਹਾਲ ਉਪਲਬਧ ਨਹੀਂ (Integration Ready)',
    gbpDesc: 'Google Business Profile ਰਿਵਿਊ ਫਿਲਹਾਲ ਉਪਲਬਧ ਨਹੀਂ ਹਨ। ਭਵਿੱਖ ਵਿੱਚ ਕਨੈਕਟ ਹੋਣ ਤੇ ਪ੍ਰਮਾਣਿਕ ਰਿਵਿਊ ਸਿੱਧੇ ਇੱਥੇ ਦਿਖਾਏ ਜਾਣਗੇ।',
    regionAll: 'ਸਾਰੇ ਖੇਤਰ (All)',
    regionPunjab: 'ਪੰਜਾਬ (Punjab)',
    regionNri: 'ਵਿਦੇਸ਼ / NRI',
    regionIndia: 'ਭਾਰਤ (India)',
    verified: 'ਪ੍ਰਮਾਣਿਤ',
    topics: [
      { id: 'ALL', label: 'ਸਾਰੇ ਵਿਸ਼ੇ' },
      { id: 'Career', label: 'ਕਰੀਅਰ ਤੇ ਨੌਕਰੀ' },
      { id: 'Marriage', label: 'ਵਿਆਹ ਤੇ ਮਿਲਾਨ' },
      { id: 'Vastu', label: 'ਵਾਸਤੂ ਸਲਾਹ' },
      { id: 'Love', label: 'ਪਿਆਰ ਤੇ ਪਰਿਵਾਰ' },
      { id: 'Visa', label: 'ਵਿਦੇਸ਼ / ਵੀਜ਼ਾ' },
    ],
    videoTitle: 'ਸਲਾਹ ਤੋਂ ਪਹਿਲਾਂ ਪੰਡਿਤ ਜੀ ਨਾਲ ਜੁੜਨਾ ਚਾਹੁੰਦੇ ਹੋ?',
    videoDesc: 'WhatsApp ਤੇ ਸੁਨੇਹਾ ਭੇਜ ਕੇ ਸਲਾਹ ਪ੍ਰਕਿਰਿਆ, ਫੀਸ ਅਤੇ ਸਮੇਂ ਦੀ ਉਪਲਬਧਤਾ ਬਾਰੇ ਜਾਣਕਾਰੀ ਲਓ।',
    videoBtn: 'WhatsApp ਤੇ ਪੁੱਛੋ',
    ethicsTitle: 'ਨੈਤਿਕ ਅਤੇ ਪ੍ਰਮਾਣਿਕ ਵੈਦਿਕ ਪਰੰਪਰਾ',
    ethicsDesc: 'ਅਸੀਂ ਕਿਸੇ ਚਮਤਕਾਰ ਜਾਂ ਪੱਕੇ ਨਤੀਜਿਆਂ ਦੀ ਗਾਰੰਟੀ ਦੇ ਦਾਅਵੇ ਨਹੀਂ ਕਰਦੇ। ਸਲਾਹ ਫੀਸ ਅਤੇ ਉਪਲਬਧਤਾ ਤੁਹਾਡੀ ਬੇਨਤੀ ਤੋਂ ਬਾਅਦ ਦੱਸੀ ਜਾਂਦੀ ਹੈ।',
    ctaBtn: 'ਸਲਾਹ ਲਈ ਬੇਨਤੀ ਕਰੋ',
  },
};

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({
  onOpenConsultation,
  onSelectServiceSlug,
}) => {
  const { language } = useLanguage();
  const ui = TESTIMONIAL_UI[language];
  const [filterTopic, setFilterTopic] = useState<string>('ALL');
  const [filterRegion, setFilterRegion] = useState<'ALL' | TestimonialRegion>('ALL');

  const regionTabs: { id: 'ALL' | TestimonialRegion; label: string }[] = [
    { id: 'ALL', label: ui.regionAll },
    { id: 'Punjab', label: ui.regionPunjab },
    { id: 'NRI', label: ui.regionNri },
    { id: 'India', label: ui.regionIndia },
  ];

  const filteredTestimonials = TESTIMONIALS_DATA.filter((item) => {
    const matchesRegion = filterRegion === 'ALL' || item.region === filterRegion;
    if (!matchesRegion) return false;
    if (filterTopic === 'ALL') return true;
    return (
      item.service.toLowerCase().includes(filterTopic.toLowerCase()) ||
      item.highlight.toLowerCase().includes(filterTopic.toLowerCase()) ||
      item.highlightEn.toLowerCase().includes(filterTopic.toLowerCase())
    );
  });

  return (
    <div id="testimonials-page-root" className="w-full bg-[#FAF8F3] text-[#241B2F] min-h-screen pb-20">
      {/* Banner */}
      <section className="relative bg-[#241B2F] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden text-center border-b border-[#D8B45A]/40">
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src={testimonialsBannerImg}
            alt="Haridwar Ganga Aarti Evening Lamps Banner"
            width={1376}
            height={768}
            className="w-full h-full object-cover object-center brightness-[0.92] contrast-[1.06]"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#241B2F]/80 via-[#241B2F]/72 to-[#241B2F]/88" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="inline-flex items-center gap-2 text-[#FFD97D] text-xs font-bold tracking-widest uppercase mb-4">
            <Star className="w-3.5 h-3.5 fill-[#D8B45A] text-[#D8B45A]" />
            <span>{ui.badge}</span>
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-vedic text-[#FAF8F3] tracking-tight">
            {ui.heading}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#FAF8F3]/85 max-w-2xl mx-auto leading-relaxed">
            {ui.sub}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Region Filter Tabs (India / Punjab / NRI) */}
        <div className="flex items-center sm:justify-center gap-2 overflow-x-auto pb-3 no-scrollbar">
          {regionTabs.map((r) => (
            <button
              key={r.id}
              onClick={() => setFilterRegion(r.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer min-h-[44px] ${
                filterRegion === r.id
                  ? 'bg-[#D8B45A] text-[#241B2F] shadow-sm'
                  : 'bg-[#FFFFFF] text-[#3B246B] border border-[#D8B45A]/50 hover:bg-[#F3EEE4]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{r.label}</span>
            </button>
          ))}
        </div>

        {/* Topic Filter Tabs */}
        <div className="flex items-center sm:flex-wrap sm:justify-center gap-2 overflow-x-auto pb-4 no-scrollbar mt-1">
          {ui.topics.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilterTopic(t.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer min-h-[44px] flex items-center justify-center ${
                filterTopic === t.id
                  ? 'bg-[#5B3FA8] text-white shadow-sm'
                  : 'bg-white text-[#554961] border border-[#E7DED0] hover:border-[#5B3FA8]/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
          {filteredTestimonials.map((item) => {
            const name = language === 'en' ? item.nameEn : language === 'pa' ? item.namePa : item.name;
            const location = language === 'en' ? item.locationEn : language === 'pa' ? item.locationPa : item.location;
            const date = language === 'en' ? item.dateEn : language === 'pa' ? item.datePa : item.date;
            const highlight = language === 'en' ? item.highlightEn : language === 'pa' ? item.highlightPa : item.highlight;
            const quote = language === 'en' ? item.quoteEn : language === 'pa' ? item.quotePa : item.quote;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#E7DED0] p-6 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-[#8A671F]">{item.service}</span>
                    <div className="flex items-center gap-2 text-xs text-[#554961]">
                      <span>{item.region === 'NRI' ? 'NRI / Abroad' : item.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{date}</span>
                    </div>
                  </div>

                  <h2 className="text-base font-bold font-vedic text-[#241B2F] mb-1">
                    "{highlight}"
                  </h2>

                  <p className="text-xs sm:text-sm text-[#4E4458] leading-relaxed mt-2 italic">
                    "{quote}"
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E7DED0]/60 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-sm text-[#241B2F]">{name}</span>
                      {item.verified && (
                        <span className="inline-flex items-center gap-0.5 text-[#15803D] text-xs font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {ui.verified}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[#554961] mt-0.5">
                      <MapPin className="w-3 h-3 text-[#B88A2A] shrink-0" />
                      <span>{location}</span>
                    </div>
                  </div>

                  {item.serviceSlug && onSelectServiceSlug && (
                    <button
                      onClick={() => onSelectServiceSlug(item.serviceSlug!)}
                      className="text-xs font-bold text-[#5B3FA8] hover:underline flex items-center gap-1 cursor-pointer text-right shrink-0 min-h-[44px]"
                    >
                      <span>{item.service}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Google Business Profile Integration-Ready Status */}
        <div
          id="testimonials-gbp-status"
          className="mt-8 p-5 sm:p-6 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A]/60 flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-[#5B3FA8] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#241B2F]">{ui.gbpTitle}</h2>
            <p className="text-xs sm:text-sm text-[#554961] mt-1 leading-relaxed">{ui.gbpDesc}</p>
          </div>
        </div>

        {/* Personal Intro / Pre-Booking Contact Card */}
        <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#3B246B] via-[#4A308E] to-[#241B2F] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="flex items-start gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#D8B45A]/20 border border-[#D8B45A]/50 flex items-center justify-center text-[#D8B45A] shrink-0 hidden sm:flex">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#FAF8F3]">
                {ui.videoTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#FAF8F3]/85 mt-1 max-w-xl leading-relaxed">
                {ui.videoDesc}
              </p>
            </div>
          </div>
          <a
            href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
              'Namaste Pandit Ji, I would like to ask about consultation availability and fees.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm shadow-md transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{ui.videoBtn}</span>
          </a>
        </div>

        {/* NRI / Worldwide Clarity Strip */}
        <NriTrustStrip className="mt-8" />

        {/* Ethical Standards Callout */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-white border border-[#E7DED0] text-center shadow-xs">
          <ShieldCheck className="w-10 h-10 text-[#15803D] mx-auto mb-3" />
          <h2 className="text-lg font-bold font-vedic text-[#241B2F]">
            {ui.ethicsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#554961] max-w-xl mx-auto mt-1.5 leading-relaxed">
            {ui.ethicsDesc}
          </p>
          <div className="mt-6">
            <button
              onClick={() => onOpenConsultation()}
              className="px-8 py-3.5 rounded-xl bg-[#5B3FA8] hover:bg-[#473085] text-white font-bold text-sm shadow-md transition-colors cursor-pointer min-h-[48px]"
            >
              {ui.ctaBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
