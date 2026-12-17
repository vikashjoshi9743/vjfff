import React from 'react';
import {
  ChevronRight,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Heart,
  HeartHandshake,
  Users,
  Home,
  Baby,
  Compass,
  Briefcase,
  TrendingUp,
  Building,
  Coins,
  Plane,
  Globe,
  Building2,
  BookMarked,
  Sun,
  SunMedium,
  User,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  FileText,
  ShieldCheck,
  PhoneCall,
  Calendar,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ServiceDetailData } from '../types';
import { SERVICE_DETAILS_MAP } from '../data/serviceDetailsData';
import { BLOG_POSTS_MAP } from '../data/blogData';
import { SERVICES_DATA, PANDIT_INFO, CONSULTATION_STEPS } from '../data/astrologyData';
import { AppRoute } from '../components/Navbar';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute, topic?: string) => void;
  onSelectServiceSlug: (slug: string) => void;
  onNavigateToBlog?: (slug: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
  onSelectServiceSlug,
  onNavigateToBlog
}) => {
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(0);
  const service: ServiceDetailData | undefined = SERVICE_DETAILS_MAP[slug] || SERVICE_DETAILS_MAP['love-relationship'];

  // Helper to get matching icon
  const getTopicIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-5 h-5 text-[#B88A2A]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#B88A2A]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#B88A2A]" />;
      case 'Home':
        return <Home className="w-5 h-5 text-[#B88A2A]" />;
      case 'Baby':
        return <Baby className="w-5 h-5 text-[#B88A2A]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#B88A2A]" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-[#B88A2A]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#B88A2A]" />;
      case 'Building':
        return <Building className="w-5 h-5 text-[#B88A2A]" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-[#B88A2A]" />;
      case 'Coins':
        return <Coins className="w-5 h-5 text-[#B88A2A]" />;
      case 'Plane':
        return <Plane className="w-5 h-5 text-[#B88A2A]" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-[#B88A2A]" />;
      case 'BookMarked':
        return <BookMarked className="w-5 h-5 text-[#B88A2A]" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-[#B88A2A]" />;
      case 'SunMedium':
        return <SunMedium className="w-5 h-5 text-[#B88A2A]" />;
      case 'User':
        return <User className="w-5 h-5 text-[#B88A2A]" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-[#B88A2A]" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#B88A2A]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#B88A2A]" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-5 h-5 text-[#B88A2A]" />;
    }
  };

  const whatsappMessage = encodeURIComponent(
    `🙏 प्रणाम पंडित जी, मुझे "${service.title}" के बारे में परामर्श चाहिए।`
  );

  const handleStartConsultation = () => {
    onNavigate('consultation', service.title);
  };

  // Find related service objects
  const relatedServices = (service.relatedSlugs || [])
    .map((s) => SERVICES_DATA.find((item) => item.id === s))
    .filter((item): item is (typeof SERVICES_DATA)[number] => Boolean(item));

  return (
    <div id="service-detail-root" className="min-h-screen bg-[#FAF8F3] text-[#241B2F] pb-20">
      {/* 1. Unified Full-Width Integrated Service Banner */}
      <section
        id="service-hero"
        className="relative w-full overflow-hidden bg-[#241B2F] border-b border-[#D8B45A]/40 text-[#FAF8F3] shadow-md"
      >
        {/* Full-bleed background visual matching this exact service */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src={service.imageUrl}
            alt={service.imageAlt}
            width={1200}
            height={670}
            className="w-full h-full object-cover object-[center_28%] brightness-[0.95] contrast-[1.06] saturate-[1.12]"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            referrerPolicy="no-referrer"
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#241B2F]/95 via-[#241B2F]/78 via-50% to-[#241B2F]/25" />
          <div className="sm:hidden absolute inset-0 bg-gradient-to-b from-[#241B2F]/88 via-[#241B2F]/78 to-[#241B2F]/92" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/60 via-transparent to-[#241B2F]/35" />
        </div>

        {/* Gold accent hairlines */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B45A]/70 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B45A]/80 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:py-14 lg:py-16">
          {/* Breadcrumbs inside banner */}
          <nav id="service-breadcrumb" aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center flex-wrap gap-2 text-xs text-[#FAF8F3]/85">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FFDE82] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#D8B45A]" />
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#FFDE82] transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#D8B45A]" />
              </li>
              <li className="font-semibold text-[#FFDE82] truncate max-w-[220px] sm:max-w-none">
                {service.titleEn}
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3B246B]/85 backdrop-blur-md border border-[#D8B45A]/65 text-[#FFDE82] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
              <span>No. {service.number}</span>
              <span className="w-1 h-1 rounded-full bg-[#D8B45A]" />
              <span>{service.category}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-vedic text-white leading-tight tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              {service.title}
            </h1>

            <p className="text-xs sm:text-sm font-cinzel font-bold text-[#FFDE82] tracking-wider mt-2 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              {service.titleEn}
            </p>

            <p className="text-sm sm:text-lg text-[#FAF8F3]/95 mt-4 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              {service.heroDescription}
            </p>

            {/* Hero CTA Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <button
                id="hero-primary-consult-btn"
                onClick={handleStartConsultation}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] border border-[#D8B45A]/50 text-white font-bold text-sm sm:text-base shadow-lg shadow-black/30 transition-all cursor-pointer min-h-[48px]"
              >
                <span>इस विषय पर Consultation लें</span>
                <ArrowRight className="w-4 h-4 text-[#FFDE82]" />
              </button>

              <a
                id="hero-whatsapp-btn"
                href={`${PANDIT_INFO.whatsappUrl}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm sm:text-base shadow-lg shadow-black/25 transition-all min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp पर पूछें</span>
              </a>
            </div>

            {/* Quick Assurance Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#FAF8F3]/90">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                <span>30+ Years Vedic Experience</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FFDE82]" />
                <span>Private &amp; Confidential Consultation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About This Service Section */}
      <section id="service-about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D8B45A]/15 text-[#8C691B] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>विस्तृत परिचय</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
            इस सेवा के बारे में (About This Service)
          </h2>

          <div className="w-12 h-1 bg-[#B88A2A] rounded-full mt-2 mb-6" />

          <p className="text-base sm:text-lg text-[#52485D] leading-relaxed">
            {service.aboutText}
          </p>

          {service.aboutHighlights && service.aboutHighlights.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#E7DED0] grid grid-cols-1 sm:grid-cols-3 gap-4">
              {service.aboutHighlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0]/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#5B3FA8] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#241B2F]">{highlight}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. What Can Be Discussed (Topic Cards) */}
      <section id="service-topics" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5B3FA8]/10 text-[#5B3FA8] text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>चर्चा के मुख्य बिंदु</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
            परामर्श में क्या-क्या चर्चा हो सकती है?
          </h2>
          <p className="text-sm text-[#6F6578] mt-2">
            आपकी व्यक्तिगत परिस्थिति और प्रश्नों के आधार पर इन प्रमुख विषयों पर विश्लेषण किया जाता है:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.topics.map((topic, index) => (
            <div
              key={index}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E7DED0] p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F3] border border-[#D8B45A]/40 flex items-center justify-center mb-4">
                  {getTopicIcon(topic.icon)}
                </div>
                <h3 className="text-base font-bold text-[#241B2F] font-vedic mb-2">
                  {topic.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6578] leading-relaxed">
                  {topic.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7DED0]/60 flex items-center text-[11px] font-semibold text-[#5B3FA8]">
                <span>1-on-1 विचार</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Who May Consider & Information Needed (2 Columns) */}
      <section id="service-considerations" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Who Should Consider */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#5B3FA8]/10 text-[#5B3FA8] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#5B3FA8]" />
              </div>
              <h3 className="text-xl font-bold font-vedic text-[#241B2F]">
                यह परामर्श किनके लिए उपयोगी है?
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#6F6578] mb-5">
              यदि आप नीचे दी गई परिस्थितियों या निर्णयों से गुजर रहे हैं, तो यह परामर्श आपके लिए सहायक सिद्ध हो सकता है:
            </p>
            <ul className="space-y-3">
              {service.whoShouldConsider.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-[#52485D]">
                  <span className="w-2 h-2 rounded-full bg-[#B88A2A] mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Information Needed */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#B88A2A]/10 text-[#B88A2A] flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#B88A2A]" />
              </div>
              <h3 className="text-xl font-bold font-vedic text-[#241B2F]">
                परामर्श हेतु आवश्यक विवरण
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#6F6578] mb-5">
              सटीक कुंडली विश्लेषण के लिए निम्नलिखित विवरण आवश्यक हैं:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
              {service.infoRequired.map((info, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0]/80 text-xs font-medium text-[#241B2F]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span className="truncate">{info}</span>
                </div>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-[#D8B45A]/10 border border-[#D8B45A]/30 text-xs text-[#8C691B] leading-relaxed">
              <span className="font-bold">नोट:</span> यदि जन्म समय उपलब्ध न हो, तो प्रश्न कुंडली अथवा व्यक्तिगत परिस्थिति के आधार पर परामर्श दिया जा सकता है।
            </div>
          </div>
        </div>
      </section>

      {/* 6. How Consultation Works (6 Steps) */}
      <section id="service-steps" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold text-[#5B3FA8] uppercase tracking-wider mb-2">
            सरल प्रक्रिया · CONSULTATION PROCESS
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
            परामर्श प्रक्रिया (How Consultation Works)
          </h2>
          <p className="text-sm text-[#554961] mt-2">
            6 सरल चरणों में व्यक्तिगत एवं प्रामाणिक वैदिक मार्गदर्शन प्राप्त करें। Consultation fees and availability will be shared after your enquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CONSULTATION_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E7DED0] p-6 text-center shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5B3FA8] to-[#B88A2A]" />
              <div className="w-10 h-10 rounded-full bg-[#5B3FA8] text-white font-bold flex items-center justify-center mx-auto mb-4 text-sm shadow-sm">
                {step.step}
              </div>
              <h3 className="text-base font-bold text-[#241B2F] font-vedic mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#554961] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Related Services Section */}
      {relatedServices.length > 0 && (
        <section id="service-related" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold font-vedic text-[#241B2F]">
                संबंधित सेवाएं (Related Services)
              </h2>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-1">
                अन्य विषयों पर भी विस्तृत जानकारी प्राप्त करें
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="text-xs font-bold text-[#5B3FA8] hover:text-[#4A308E] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>सभी सेवाएं देखें</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectServiceSlug(rel.id)}
                className="group bg-[#FFFFFF] rounded-2xl border border-[#E7DED0] p-4 shadow-sm hover:shadow-md hover:border-[#5B3FA8]/40 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-[#FAF8F3]">
                    <img
                      src={rel.imageUrl}
                      alt={rel.imageAlt}
                      width={720}
                      height={540}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-[11px] font-bold text-[#B88A2A] uppercase tracking-wider mb-1">
                    No. {rel.number} • {rel.category}
                  </div>
                  <h3 className="text-base font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#6F6578] mt-1 line-clamp-2">
                    {rel.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E7DED0]/60 flex items-center justify-between text-xs font-bold text-[#5B3FA8]">
                  <span>विवरण पढ़ें</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Service FAQs Accordion Section */}
      {service.faqs && service.faqs.length > 0 && (
        <section id="service-faqs" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="w-5 h-5 text-[#B88A2A]" />
            <h2 className="text-xl sm:text-2xl font-extrabold font-vedic text-[#241B2F]">
              अक्सर पूछे जाने वाले प्रश्न (FAQs)
            </h2>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E7DED0] bg-white overflow-hidden shadow-2xs transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-sm text-[#241B2F]">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#5B3FA8] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#8C8295] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#6F6578] leading-relaxed border-t border-[#FAF8F3] pt-2">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. Related Knowledge / Blog Articles */}
      {service.relatedBlogSlugs && service.relatedBlogSlugs.length > 0 && onNavigateToBlog && (
        <section id="service-related-articles" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="p-6 rounded-3xl bg-white border border-[#E7DED0] shadow-2xs">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-[#B88A2A]" />
              <h3 className="text-base font-bold font-vedic text-[#241B2F]">
                इस विषय पर ज्ञानवर्धक आलेख पढ़ें
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.relatedBlogSlugs.map((blogSlug) => {
                const article = BLOG_POSTS_MAP[blogSlug];
                if (!article) return null;
                return (
                  <div
                    key={blogSlug}
                    onClick={() => onNavigateToBlog(blogSlug)}
                    className="group p-3 rounded-xl border border-[#E7DED0] hover:border-[#5B3FA8] bg-[#FAF8F3] hover:bg-white transition-all cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="line-clamp-2 text-xs font-bold text-[#241B2F] group-hover:text-[#5B3FA8]">
                      {article.title}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5B3FA8] shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 8. Big Final Action CTA Card */}
      <section id="service-final-cta" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#241B2F] via-[#35254A] to-[#1E1726] p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden border border-[#D8B45A]/40">
          <div className="w-14 h-14 rounded-2xl bg-[#D8B45A]/20 border border-[#D8B45A]/40 flex items-center justify-center mx-auto text-[#D8B45A] mb-5 shadow-sm">
            <Sparkles className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-vedic text-[#FAF8F3] leading-tight">
            क्या आप {service.title} के संबंध में परामर्श चाहते हैं?
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#FAF8F3]/80 max-w-lg mx-auto leading-relaxed">
            पंडित सरवन जी (30+ वर्ष अनुभव, Ph.D. संस्कृत) से अपनी जन्म कुंडली के आधार पर 1-on-1 व्यक्तिगत मार्गदर्शन प्राप्त करें।
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="cta-consultation-button"
              onClick={handleStartConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#D8B45A] hover:bg-[#B88A2A] text-[#241B2F] font-extrabold text-base shadow-lg transition-all cursor-pointer min-h-[50px]"
            >
              <span>Consultation Book करें</span>
              <ArrowRight className="w-5 h-5 text-[#241B2F]" />
            </button>

            <a
              id="cta-whatsapp-button"
              href={`${PANDIT_INFO.whatsappUrl}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-base shadow-lg transition-all min-h-[50px]"
            >
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp पर पूछें</span>
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#FAF8F3]/60">
            <ShieldCheck className="w-4 h-4 text-[#D8B45A]" />
            <span>पूर्ण गोपनीयता एवं प्रामाणिक वैदिक मार्गदर्शन</span>
          </div>
        </div>
      </section>

      {/* 9. Ethical Vedic Disclaimer */}
      <footer id="service-disclaimer" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 text-center">
        <p className="text-xs text-[#8C8295] leading-relaxed border-t border-[#E7DED0] pt-6">
          <span className="font-semibold text-[#6F6578]">अस्वीकरण (Disclaimer):</span>{' '}
          {service.disclaimer ||
            'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'}
        </p>
      </footer>
    </div>
  );
};
