import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  Mail,
  Instagram,
  CheckCircle2,
  Compass,
  Heart,
  BookOpen,
  Lock,
  MessageSquare,
  Shield,
  Layers,
  MapPin,
  Flame,
  Star,
  Quote,
  GraduationCap,
  ScrollText,
  Compass as VastuIcon,
  Eye,
  Award,
  Medal,
  Image as ImageIcon
} from 'lucide-react';
import { PANDIT_INFO, SERVICES_DATA } from '../data/astrologyData';
import { PORTRAIT_IMAGES } from '../data/portraitVisuals';
import { PAGE_BANNERS } from '../data/bannerVisuals';
import haridwarImg from '../assets/images/haridwar_darshan_feed_1788599633208.webp';
import { HONOURS_DATA, HonourMedalItem } from '../data/honoursData';
import { PageBanner } from '../components/PageBanner';
import { ServiceItem } from '../types';

interface AboutPageProps {
  onOpenConsultation: (topicId?: string) => void;
  onNavigateHome: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenConsultation,
  onNavigateHome
}) => {
  // If real photograph (/images/pandit-sarwan-ji.jpg) exists, it will load;
  // otherwise it seamlessly falls back to the high-detail AI-generated Astrology Visual.
  const [useRealPhoto, setUseRealPhoto] = useState(true);

  return (
    <div className="bg-[#FAF8F3] text-[#241B2F] selection:bg-[#5B3FA8]/20 selection:text-[#3B246B]">
      
      {/* 0. Premium HD Cosmic Astrology Banner */}
      <PageBanner
        id="about-page-banner"
        image={PAGE_BANNERS.about.image}
        images={PAGE_BANNERS.about.images}
        badge={PAGE_BANNERS.about.badge}
        title={PAGE_BANNERS.about.title}
        subtitle={PAGE_BANNERS.about.subtitle}
        englishTitle={PAGE_BANNERS.about.englishTitle}
        description={PAGE_BANNERS.about.description}
        objectPosition={PAGE_BANNERS.about.objectPosition}
        breadcrumbs={[
          { label: 'Home', onClick: onNavigateHome },
          { label: 'पंडित सरवन जी (About)', isActive: true },
        ]}
      />
      
      {/* ==================================================== */}
      {/* 1. ABOUT HERO (Two-Column Hero with Portrait Frame) */}
      {/* ==================================================== */}
      <section className="relative py-12 lg:py-20 overflow-hidden border-b border-[#E7DED0]/70">
        {/* Soft Background Accents */}
        <div className="absolute top-12 left-1/4 w-96 h-96 rounded-full bg-[#5B3FA8]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-[#D8B45A]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* LEFT COLUMN: Hero Copy & Verified Profile Info */}
            <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
              
              {/* Sacred Invocation Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8B45A] shadow-xs text-xs font-bold text-[#B88A2A] mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
                <span className="font-vedic tracking-wide">🙏 ॐ नमः शिवाय 🙏</span>
              </div>

              {/* Section Subheading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight sm:leading-tight">
                पंडित सरवन जी <br />
                <span className="gold-gradient-text">परंपरा एवं व्यक्तिगत मार्गदर्शन</span>
              </h2>

              {/* Exact Tagline below Pandit Sarwan Ji's name */}
              <p className="mt-3.5 text-base sm:text-lg font-cinzel font-bold text-[#5B3FA8] tracking-wide">
                Astro-Love, Career & Life Solution
              </p>

              {/* Main Paragraph */}
              <p className="mt-5 text-base sm:text-lg text-[#6F6578] leading-relaxed max-w-2xl">
                पंडित सरवन जी (हरिद्वार) पिछले 30+ वर्षों से वैदिक ज्योतिष, कुंडली विश्लेषण एवं वास्तु परामर्श के क्षेत्र में शुद्ध, सात्विक एवं व्यक्तिगत मार्गदर्शन प्रदान कर रहे हैं।
              </p>

              {/* Verified Profile Information Grid */}
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-2xl">
                
                {/* 1. Experience */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#5B3FA8] mb-0.5">
                    <Compass className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span className="font-cinzel">30+ YEARS</span>
                  </div>
                  <span className="text-[11px] text-[#6F6578] font-medium">अनुभव (Experience)</span>
                </div>

                {/* 2. Qualification */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#5B3FA8] mb-0.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span className="font-cinzel">Ph.D. SANSKRIT</span>
                  </div>
                  <span className="text-[11px] text-[#6F6578] font-medium">विद्यावारिधि (संस्कृत)</span>
                </div>

                {/* 3. Location */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#5B3FA8] mb-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span className="font-cinzel">HARIDWAR</span>
                  </div>
                  <span className="text-[11px] text-[#6F6578] font-medium">हरिद्वार, उत्तराखंड</span>
                </div>

                {/* 4. Vedic Astrology */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#5B3FA8] mb-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>वैदिक ज्योतिष</span>
                  </div>
                  <span className="text-[11px] text-[#6F6578] font-medium">Vedic Astrology</span>
                </div>

                {/* 5. Kundli Analysis */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#5B3FA8] mb-0.5">
                    <ScrollText className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>कुंडली विश्लेषण</span>
                  </div>
                  <span className="text-[11px] text-[#6F6578] font-medium">Kundli Analysis</span>
                </div>

                {/* 6. Vastu Consultation */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#5B3FA8] mb-0.5">
                    <VastuIcon className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>वास्तु परामर्श</span>
                  </div>
                  <span className="text-[11px] text-[#6F6578] font-medium">Vastu Consultation</span>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
                <button
                  type="button"
                  id="about-hero-consultation-btn"
                  onClick={() => onOpenConsultation()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] shadow-md shadow-[#5B3FA8]/20 border border-[#5B3FA8]/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer min-h-[48px]"
                >
                  <Sparkles className="w-4 h-4 text-[#D8B45A]" />
                  <span>परामर्श लें →</span>
                </button>

                <a
                  href={PANDIT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#15803D] bg-[#22C55E]/10 border border-[#22C55E]/30 hover:bg-[#22C55E]/20 transition-colors min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp पर पूछें</span>
                </a>
              </div>

            </div>

            {/* RIGHT COLUMN: Premium Astrologer Portrait Card (Aspect 4:5) */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2 w-full">
              <div className="relative w-full max-w-sm sm:max-w-md">
                
                {/* Ambient Glow / Halo Frame */}
                <div className="absolute -inset-2.5 rounded-[32px] bg-gradient-to-tr from-[#D8B45A]/35 via-[#5B3FA8]/20 to-[#D8B45A]/30 blur-lg pointer-events-none" />

                <div className="relative rounded-[28px] bg-[#FFFFFF] border-2 border-[#D8B45A] overflow-hidden shadow-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center">
                  
                  {/* Portrait Container with 4:5 Aspect Ratio */}
                  <div className="w-full aspect-[4/5] rounded-[20px] bg-[#241B2F] border border-[#D8B45A]/50 relative overflow-hidden shadow-inner group">
                    
                    {useRealPhoto ? (
                      <img
                        src="/images/pandit-sarwan-ji.webp"
                        alt="Pandit Sarwan Ji - Vedic Astrologer"
                        width={720}
                        height={964}
                        loading="lazy"
                        decoding="async"
                        onError={() => setUseRealPhoto(false)}
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <img
                        src={PORTRAIT_IMAGES.aboutPortrait}
                        alt="Vedic Astrology Consultation Visual"
                        width={720}
                        height={964}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-700"
                      />
                    )}

                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/90 via-[#241B2F]/20 to-transparent pointer-events-none" />

                    {/* Top Subtle Label: Representation Visual */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#241B2F]/85 backdrop-blur-md border border-[#D8B45A]/70 text-[10px] sm:text-[11px] font-bold text-[#FAF8F3] tracking-wide shadow-md">
                        <Sparkles className="w-3 h-3 text-[#D8B45A]" />
                        <span>Representation Visual · Photo Pending</span>
                      </span>

                      <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[10px] font-bold text-[#D8B45A] border border-white/10 uppercase tracking-widest font-cinzel">
                        HARIDWAR
                      </span>
                    </div>

                    {/* Bottom Caption Inside Image */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 text-left text-white">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 text-xs text-[#D8B45A] font-bold">
                          <Eye className="w-3.5 h-3.5" />
                          <span>Representation Visual</span>
                        </div>
                        <p className="text-base font-bold font-vedic text-[#FAF8F3]">
                          वैदिक ज्योतिष परामर्श अध्ययन
                        </p>
                        <p className="text-[11px] text-[#E7DED0]/90 line-clamp-1">
                          Verified portrait photographs &amp; certificates pending upload
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Bottom Verification Strip */}
                  <div className="mt-4 w-full flex items-center justify-between px-2 text-xs">
                    <div className="flex items-center gap-1.5 text-[#3B246B] font-semibold">
                      <Shield className="w-4 h-4 text-[#15803D]" />
                      <span>30+ Years Vedic Practice</span>
                    </div>
                    <span className="font-cinzel text-[11px] font-bold text-[#B88A2A] tracking-wider">
                      Ph.D. SANSKRIT
                    </span>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 2. CREDENTIALS & PHOTO VERIFICATION SLOTS            */}
      {/* ==================================================== */}
      <section id="honours-and-recognition" className="py-16 lg:py-20 bg-[#F3EEE4] border-t border-[#E7DED0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <p className="text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2 font-cinzel">
              CREDENTIALS &amp; VERIFICATION RECORDS
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight">
              शैक्षणिक प्रमाणपत्र एवं <span className="gold-gradient-text">वास्तविक अभिलेख</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#554961] leading-relaxed">
              Academic certificates and authentic photographs will be published here after verification.
            </p>
          </div>

          {/* 2 Clean Upload-Ready Verification Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {HONOURS_DATA.map((honour) => {
              const isCertificate = honour.type === 'certificate';

              return (
                <div
                  key={honour.id}
                  id={honour.id}
                  className="group rounded-[24px] bg-[#FFFFFF] border border-[#E7DED0] p-5 sm:p-7 flex flex-col justify-between shadow-sm overflow-hidden"
                >
                  <div>
                    {/* Top Label & Icon Header */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="text-xs font-bold font-cinzel tracking-wider uppercase text-[#8A671F]">
                        {honour.badge}
                      </span>

                      <div className="w-10 h-10 rounded-xl flex items-center justify-center border bg-[#FAF8F3] border-[#D8B45A]/50 text-[#5B3FA8]">
                        {isCertificate ? <Award className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold font-cinzel text-[#241B2F] tracking-wide">
                      {honour.titleEn}
                    </h3>
                    <p className="text-sm font-semibold font-vedic text-[#5B3FA8] mt-0.5">
                      {honour.titleHi}
                    </p>

                    {/* Neutral Verification Placeholder Area */}
                    <div className="mt-5 relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-[#FAF8F3] border border-[#E7DED0] flex items-center justify-center p-4">
                      {honour.photoUrl ? (
                        <div className="w-full h-full rounded-xl overflow-hidden bg-[#241B2F] relative flex items-center justify-center">
                          <img
                            src={honour.photoUrl}
                            alt={honour.photoAlt || honour.titleEn}
                            width={720}
                            height={540}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-full h-full rounded-xl border-2 border-dashed border-[#D8B45A]/60 bg-[#FFFFFF] flex flex-col items-center justify-center p-6 text-center">
                          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3.5 border border-[#D8B45A]/50 bg-[#FAF8F3] text-[#5B3FA8]">
                            {isCertificate ? <Medal className="w-7 h-7" /> : <ImageIcon className="w-7 h-7" />}
                          </div>

                          <span className="font-cinzel text-sm sm:text-base font-bold text-[#3B246B] tracking-wider uppercase">
                            {honour.statusLabelEn}
                          </span>

                          <span className="text-xs sm:text-sm text-[#554961] font-medium mt-1">
                            {honour.statusLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Description */}
                  <div className="mt-5 pt-4 border-t border-[#E7DED0] flex items-start gap-2 text-xs sm:text-sm text-[#554961] font-medium leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{honour.description}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Transparent Disclosure Note at Bottom */}
          <div className="mt-10 sm:mt-12 max-w-5xl mx-auto rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] p-4 sm:p-6 shadow-sm flex items-center gap-3 sm:gap-4 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/60 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
              <Sparkles className="w-5 h-5 text-[#B88A2A]" />
            </div>
            <p className="text-xs sm:text-sm md:text-base font-vedic text-[#3B246B] font-medium leading-relaxed">
              Consultation fees and availability will be shared after your enquiry. Authentic portraits and academic documents are verified before publication.
            </p>
          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 3. PERSONAL INTRODUCTION (Story & Vision) */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>परिचय • ABOUT PANDIT JI</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-vedic text-[#241B2F] leading-tight">
            पंडित सरवन जी के बारे में
          </h2>

          <div className="mt-8 space-y-6 text-base sm:text-lg text-[#6F6578] leading-relaxed text-left sm:text-center">
            <p>
              हर व्यक्ति के जीवन में कुछ ऐसे प्रश्न और परिस्थितियाँ आती हैं जहाँ वह सही दिशा और समझ की तलाश करता है। वैदिक ज्योतिष और कुंडली के माध्यम से जीवन के विभिन्न पहलुओं को समझने के लिए व्यक्तिगत मार्गदर्शन प्राप्त किया जा सकता है।
            </p>
            <p className="text-[#241B2F] font-medium">
              पंडित सरवन जी हर व्यक्ति की परिस्थिति और प्रश्न को ध्यान से समझकर consultation का मार्गदर्शन प्रदान करते हैं।
            </p>
          </div>

          {/* Highlight Badge Bar */}
          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A]/70 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold font-cinzel text-[#3B246B]">
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
              <span>Personal Attention</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-[#D8B45A]" />
            <div className="flex items-center gap-2 text-sm font-bold font-cinzel text-[#3B246B]">
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
              <span>Traditional Knowledge</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-[#D8B45A]" />
            <div className="flex items-center gap-2 text-sm font-bold font-cinzel text-[#3B246B]">
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
              <span>Clear Guidance</span>
            </div>
          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 3. EXPERIENCE SECTION (30+ Years Timeline Visual) */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-24 bg-[#F3EEE4] border-t border-[#E7DED0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-3">
              <Compass className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>तीन दशकों का अनुभव</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F]">
              30+ वर्षों का <span className="gold-gradient-text">अनुभव</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#6F6578] leading-relaxed">
              तीन दशकों से अधिक समय से वैदिक ज्योतिष, कुंडली एवं वास्तु से जुड़े विषयों पर consultation और guidance.
            </p>
          </div>

          {/* Experience Timeline Visual Architecture */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {/* Step 1: Early Experience */}
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold font-cinzel text-[#B88A2A] tracking-wider uppercase">
                    STAGE 01
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#F3EEE4] border border-[#D8B45A]/50 flex items-center justify-center text-xs font-bold text-[#5B3FA8]">
                    1
                  </div>
                </div>
                <h3 className="text-lg font-bold font-vedic text-[#241B2F]">
                  प्रारंभिक अध्ययन एवं अनुभव
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6578] mt-2.5 leading-relaxed">
                  वैदिक ज्योतिष के मूल पाराशरी सिद्धांतों, ग्रह गणना एवं प्राचीन ग्रंथों का गहन अध्ययन।
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#E7DED0]/60 text-[11px] font-semibold text-[#5B3FA8]">
                EARLY EXPERIENCE
              </div>
            </div>

            {/* Step 2: Years of Practice */}
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold font-cinzel text-[#B88A2A] tracking-wider uppercase">
                    STAGE 02
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#F3EEE4] border border-[#D8B45A]/50 flex items-center justify-center text-xs font-bold text-[#5B3FA8]">
                    2
                  </div>
                </div>
                <h3 className="text-lg font-bold font-vedic text-[#241B2F]">
                  निरंतर परामर्श एवं साधना
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6578] mt-2.5 leading-relaxed">
                  हजारों कुंडलियों के परीक्षण द्वारा ग्रहों की दशा, गोचर व भावों के सूक्ष्म प्रभावों का व्यावहारिक अनुभव।
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#E7DED0]/60 text-[11px] font-semibold text-[#5B3FA8]">
                YEARS OF PRACTICE
              </div>
            </div>

            {/* Step 3: 30+ Years Landmark */}
            <div className="rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F3] to-[#F3EEE4] border-2 border-[#D8B45A] p-6 shadow-md shadow-[#5B3FA8]/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold font-cinzel text-[#B88A2A] tracking-wider uppercase">
                    MILESTONE
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#5B3FA8] text-[#FFFFFF] flex items-center justify-center text-xs font-bold">
                    ★
                  </div>
                </div>
                <h3 className="text-xl font-bold font-vedic text-[#3B246B]">
                  30+ वर्षों की प्रतिष्ठा
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6578] mt-2.5 leading-relaxed">
                  हरिद्वार की पवित्र धरा से श्रद्धालुओं व जिज्ञासुओं को बिना किसी अंधविश्वास के शुद्ध व सात्विक मार्गदर्शन।
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#D8B45A]/60 text-[11px] font-bold text-[#B88A2A] font-cinzel">
                30+ YEARS OF DEDICATION
              </div>
            </div>

            {/* Step 4: Today */}
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold font-cinzel text-[#15803D] tracking-wider uppercase">
                    CURRENT
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-xs font-bold text-[#15803D]">
                    ✓
                  </div>
                </div>
                <h3 className="text-lg font-bold font-vedic text-[#241B2F]">
                  वर्तमान डिजिटल परामर्श
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6578] mt-2.5 leading-relaxed">
                  देश-विदेश के लोगों को WhatsApp एवं फोन के माध्यम से सुलभ, प्रामाणिक व व्यक्तिगत ज्योतिषीय परामर्श।
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#E7DED0]/60 text-[11px] font-semibold text-[#5B3FA8]">
                TODAY & BEYOND
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 4. AREAS OF EXPERTISE (8 Visual Cards) */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>परामर्श क्षेत्र • CONSULTATION DOMAINS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F]">
              विशेषज्ञता के <span className="gold-gradient-text">क्षेत्र</span>
            </h2>

            <p className="mt-3 text-base text-[#6F6578]">
              जीवन के हर महत्वपूर्ण आयाम के लिए वैदिक सिद्धांतों पर आधारित परामर्श।
            </p>
          </div>

          {/* 8 Cards Grid: 3 cols on desktop/laptop, 2 on tablet, 1 on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.slice(0, 9).map((service) => (
              <div
                key={service.id}
                id={`about-service-${service.id}`}
                className="group rounded-[20px] bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#D8B45A] p-3 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-xl hover:shadow-[#5B3FA8]/10 overflow-hidden cursor-pointer"
                onClick={() => onOpenConsultation(service.id)}
              >
                {/* Image area (Aspect 4:3) */}
                <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#241B2F]">
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/85 via-transparent to-transparent" />
                  
                  {/* Top Label */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#241B2F]/85 backdrop-blur-xs border border-[#D8B45A]/80 text-[9px] font-bold text-[#D8B45A] tracking-wider uppercase">
                      {service.label}
                    </span>
                  </div>

                  {/* Bottom English Title */}
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <span className="text-xs font-cinzel font-bold text-[#FAF8F3] tracking-wide truncate block">
                      {service.titleEn}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-3 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-base font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#6F6578] mt-1.5 leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E7DED0]/80 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#6F6578]">मार्गदर्शन</span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FA8] group-hover:text-[#3B246B]">
                      <span>जानें अधिक</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B88A2A] group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 5. MY APPROACH (3 Large Steps) */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-24 bg-[#F3EEE4] border-t border-[#E7DED0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-3">
              <Layers className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>कार्यप्रणाली • PROCESS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F]">
              मेरा Consultation <span className="gold-gradient-text">Approach</span>
            </h2>

            <p className="mt-3 text-base text-[#6F6578]">
              प्रत्येक परामर्श को एक स्पष्ट, व्यावहारिक और प्रामाणिक प्रक्रिया के अनुसार संचालित किया जाता है।
            </p>
          </div>

          {/* 3 Step Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 01 */}
            <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E7DED0] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#5B3FA8]/5 rounded-bl-full pointer-events-none" />
              <div>
                <span className="font-cinzel text-3xl font-black text-[#D8B45A]/80">
                  01
                </span>
                <h3 className="text-2xl font-bold font-vedic text-[#241B2F] mt-3">
                  समझना
                </h3>
                <p className="text-sm sm:text-base text-[#6F6578] mt-3 leading-relaxed">
                  सबसे पहले आपकी परिस्थिति और प्रश्न को ध्यानपूर्वक समझना।
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7DED0] text-xs font-semibold text-[#5B3FA8] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                <span>धैर्यपूर्वक श्रवण व प्रश्न स्पष्टीकरण</span>
              </div>
            </div>

            {/* Step 02 */}
            <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E7DED0] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D8B45A]/10 rounded-bl-full pointer-events-none" />
              <div>
                <span className="font-cinzel text-3xl font-black text-[#D8B45A]/80">
                  02
                </span>
                <h3 className="text-2xl font-bold font-vedic text-[#241B2F] mt-3">
                  विश्लेषण
                </h3>
                <p className="text-sm sm:text-base text-[#6F6578] mt-3 leading-relaxed">
                  उपलब्ध जन्म जानकारी और प्रश्न के आधार पर ज्योतिषीय दृष्टिकोण से analysis करना।
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7DED0] text-xs font-semibold text-[#5B3FA8] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                <span>कुंडली, दशा व गोचर का सूक्ष्म अध्ययन</span>
              </div>
            </div>

            {/* Step 03 */}
            <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E7DED0] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#5B3FA8]/5 rounded-bl-full pointer-events-none" />
              <div>
                <span className="font-cinzel text-3xl font-black text-[#D8B45A]/80">
                  03
                </span>
                <h3 className="text-2xl font-bold font-vedic text-[#241B2F] mt-3">
                  मार्गदर्शन
                </h3>
                <p className="text-sm sm:text-base text-[#6F6578] mt-3 leading-relaxed">
                  आपके प्रश्न के अनुसार स्पष्ट और practical guidance देना।
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7DED0] text-xs font-semibold text-[#5B3FA8] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                <span>सात्विक व व्यावहारिक समाधान</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 6. WHY PEOPLE CAN CONNECT (4 Cards) */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-3">
              <Heart className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>परामर्श अनुभव • THE EXPERIENCE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F]">
              एक व्यक्तिगत <span className="gold-gradient-text">Consultation Experience</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A] transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#D8B45A]/60 flex items-center justify-center text-[#5B3FA8] shadow-sm mb-4">
                <Heart className="w-6 h-6 text-[#B88A2A]" />
              </div>
              <h3 className="text-base font-bold font-cinzel text-[#241B2F]">
                PERSONAL ATTENTION
              </h3>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-2 leading-relaxed">
                हर प्रश्न को ध्यान से समझने का प्रयास।
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A] transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#D8B45A]/60 flex items-center justify-center text-[#5B3FA8] shadow-sm mb-4">
                <BookOpen className="w-6 h-6 text-[#5B3FA8]" />
              </div>
              <h3 className="text-base font-bold font-cinzel text-[#241B2F]">
                TRADITIONAL APPROACH
              </h3>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-2 leading-relaxed">
                Vedic Astrology और पारंपरिक ज्योतिषीय ज्ञान पर आधारित consultation।
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A] transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#D8B45A]/60 flex items-center justify-center text-[#5B3FA8] shadow-sm mb-4">
                <MessageSquare className="w-6 h-6 text-[#15803D]" />
              </div>
              <h3 className="text-base font-bold font-cinzel text-[#241B2F]">
                EASY COMMUNICATION
              </h3>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-2 leading-relaxed">
                हिंदी में सहज बातचीत और guidance।
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A] transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#D8B45A]/60 flex items-center justify-center text-[#5B3FA8] shadow-sm mb-4">
                <Lock className="w-6 h-6 text-[#3B246B]" />
              </div>
              <h3 className="text-base font-bold font-cinzel text-[#241B2F]">
                CONFIDENTIALITY
              </h3>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-2 leading-relaxed">
                Consultation के दौरान साझा की गई व्यक्तिगत जानकारी को privacy के साथ handle करने का ध्यान।
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 7. HARIDWAR CONNECTION (Spiritual Atmosphere) */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-24 bg-[#F3EEE4] border-t border-[#E7DED0] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="rounded-[24px] bg-[#FFFFFF] border border-[#E7DED0] p-8 sm:p-12 lg:p-14 shadow-lg flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
            
            {/* Left Content */}
            <div className="lg:w-1/2 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-4">
                <MapPin className="w-3.5 h-3.5 text-[#B88A2A]" />
                <span>पवित्र नगरी • HOLY CITY</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-vedic text-[#241B2F] leading-tight">
                हरिद्वार से जुड़ा एक <span className="gold-gradient-text">आध्यात्मिक अनुभव</span>
              </h2>

              <p className="mt-4 text-base sm:text-lg text-[#6F6578] leading-relaxed">
                हरिद्वार भारत के प्रमुख आध्यात्मिक स्थलों में से एक है। इसी आध्यात्मिक वातावरण से जुड़कर Pandit Sarwan Ji की consultation journey लोगों तक guidance पहुंचाने का माध्यम बनती है।
              </p>

              <div className="mt-6 flex items-center gap-3 text-sm font-semibold text-[#3B246B]">
                <Sparkles className="w-4 h-4 text-[#B88A2A]" />
                <span>मां गंगा की पावन भूमि से सात्विक ज्योतिषीय सेवा</span>
              </div>
            </div>

            {/* Right Tasteful Haridwar Visual */}
            <div className="lg:w-1/2 w-full">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#241B2F] border-2 border-[#D8B45A]/50 shadow-md">
                <img
                  src={haridwarImg}
                  alt="Haridwar Ganga Ghats Spiritual Atmosphere"
                  width={720}
                  height={480}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/80 via-[#241B2F]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="font-cinzel text-xs font-bold text-[#D8B45A] tracking-widest uppercase">
                    HARIDWAR GHATS
                  </span>
                  <p className="text-xs text-[#FAF8F3]/90 font-medium">
                    Ganga Dusk • Spiritual Serenity & Vedic Wisdom
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 8. QUOTE SECTION */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#E7DED0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="w-12 h-12 rounded-full bg-[#FAF8F3] border border-[#D8B45A] flex items-center justify-center text-[#B88A2A] mx-auto mb-6 shadow-sm">
            <Quote className="w-6 h-6" />
          </div>

          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-bold font-vedic text-[#241B2F] leading-snug">
            "सही सवाल पूछना, <br />
            <span className="gold-gradient-text">सही दिशा की शुरुआत हो सकती है।"</span>
          </blockquote>

          <p className="mt-3 text-sm sm:text-base font-cinzel font-semibold text-[#5B3FA8] tracking-wider uppercase">
            Clarity begins with understanding.
          </p>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 9. CONSULTATION CTA */}
      {/* ==================================================== */}
      <section className="py-16 lg:py-24 bg-[#FAF8F3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="rounded-[28px] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F3] to-[#F3EEE4] border-2 border-[#D8B45A] p-8 sm:p-12 lg:p-14 shadow-xl shadow-[#5B3FA8]/10 relative overflow-hidden">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-4 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>व्यक्तिगत परामर्श • PERSONAL CONSULTATION</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight">
              क्या आप अपनी समस्या पर <span className="gold-gradient-text">मार्गदर्शन चाहते हैं?</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#6F6578] max-w-2xl mx-auto leading-relaxed">
              अपनी Birth Details और अपना प्रश्न साझा करके consultation की शुरुआत करें।
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                id="about-cta-consult-btn"
                onClick={() => onOpenConsultation()}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] shadow-md shadow-[#5B3FA8]/25 border border-[#5B3FA8]/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#D8B45A]" />
                <span>परामर्श लें →</span>
              </button>

              <a
                href={PANDIT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#15803D] hover:bg-[#166534] shadow-md shadow-[#15803D]/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp पर संपर्क करें</span>
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* 10. CONTACT SECTION */}
      {/* ==================================================== */}
      <section className="py-14 bg-[#FFFFFF] border-t border-[#E7DED0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <h3 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F]">
              सीधे संपर्क सूत्र
            </h3>
            <p className="text-xs sm:text-sm text-[#6F6578] mt-1">
              आप किसी भी माध्यम से आसानी से जुड़ सकते हैं
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* WhatsApp */}
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-[#15803D] mb-3">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-[#6F6578] uppercase font-cinzel">
                  WhatsApp Support
                </div>
                <div className="text-base font-bold text-[#241B2F] mt-1">
                  7986877465
                </div>
              </div>
              <a
                href={PANDIT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-xs sm:text-sm font-bold text-[#FFFFFF] transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp करें</span>
              </a>
            </div>

            {/* Email */}
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#5B3FA8]/10 border border-[#5B3FA8]/30 flex items-center justify-center text-[#5B3FA8] mb-3">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-[#6F6578] uppercase font-cinzel">
                  Official Email
                </div>
                <div className="text-sm font-bold text-[#241B2F] mt-1 truncate">
                  panditsarwan.11@gmail.com
                </div>
              </div>
              <a
                href="mailto:panditsarwan.11@gmail.com"
                className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-3 rounded-lg bg-[#5B3FA8] hover:bg-[#4A308E] text-xs sm:text-sm font-bold text-[#FFFFFF] transition-colors min-h-[44px]"
              >
                <Mail className="w-4 h-4" />
                <span>Email करें</span>
              </a>
            </div>

            {/* Instagram */}
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#E1306C]/10 border border-[#E1306C]/30 flex items-center justify-center text-[#E1306C] mb-3">
                  <Instagram className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-[#6F6578] uppercase font-cinzel">
                  Instagram Profile
                </div>
                <div className="text-sm font-bold text-[#241B2F] mt-1">
                  @pandit.sarwan.11
                </div>
              </div>
              <a
                href="https://www.instagram.com/pandit.sarwan.11"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-3 rounded-lg bg-[#241B2F] hover:bg-[#3B246B] text-xs sm:text-sm font-bold text-[#FFFFFF] transition-colors min-h-[44px]"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram देखें</span>
              </a>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
