import React, { useState } from 'react';
import {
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
  Building2,
  Coins,
  Plane,
  Globe,
  BookMarked,
  Sun,
  SunMedium,
  User,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  Star,
  Clock,
  Send,
  AlertCircle,
  Search,
  Hash,
} from 'lucide-react';
import { SERVICES_DATA, PANDIT_INFO } from '../data/astrologyData';
import { MASTER_SERVICE_CATEGORIES, ServiceCategoryDef } from '../data/categoriesData';
import { SERVICE_DETAILS_MAP } from '../data/serviceDetailsData';
import { PAGE_BANNERS } from '../data/bannerVisuals';
import { PageBanner } from '../components/PageBanner';
import { ServiceItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES_PAGE_COPY } from '../data/innerPagesTranslations';
import { NriTrustStrip } from '../components/NriTrustStrip';

interface ServicesPageProps {
  onOpenConsultation: (topicOrServiceName?: string) => void;
  onNavigateHome: () => void;
  onSelectServiceSlug?: (slug: string) => void;
  initialCategory?: string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenConsultation,
  onNavigateHome,
  onSelectServiceSlug,
  initialCategory,
}) => {
  const { language } = useLanguage();
  const copy = SERVICES_PAGE_COPY[language];
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedMasterCat, setSelectedMasterCat] = useState<string>(initialCategory || 'ALL');
  const [serviceSearch, setServiceSearch] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') || '';
  });
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Sync initialCategory if changed
  React.useEffect(() => {
    if (initialCategory) {
      setSelectedMasterCat(initialCategory);
      // Also scroll to categories section
      const el = document.getElementById(`cat-section-${initialCategory}`) || document.getElementById('master-categories-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialCategory]);

  // Filter Categories matching user specifications
  const categories = [
    { id: 'ALL', label: 'सभी विषय (All 20 Topics)' },
    { id: 'RELATIONSHIP', label: 'प्रेम एवं संबंध (Relationship)' },
    { id: 'MARRIAGE', label: 'विवाह (Marriage)' },
    { id: 'FAMILY', label: 'परिवार एवं संतान (Family)' },
    { id: 'CAREER', label: 'करियर व नौकरी (Career)' },
    { id: 'BUSINESS', label: 'व्यापार व वित्त (Business)' },
    { id: 'TRAVEL', label: 'विदेश यात्रा (Travel)' },
    { id: 'VASTU', label: 'वास्तु (Vastu)' },
    { id: 'KUNDLI', label: 'कुंडली व ग्रह (Kundli)' },
    { id: 'LIFE', label: 'जीवन मार्गदर्शन (Life)' },
    { id: 'GENERAL', label: 'सामान्य व व्यक्तिगत (General)' },
  ];

  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesCat = selectedCategory === 'ALL' || service.category === selectedCategory;
    if (!serviceSearch.trim()) return matchesCat;
    const q = serviceSearch.toLowerCase().trim();
    const matchesSearch =
      service.title.toLowerCase().includes(q) ||
      service.titleEn.toLowerCase().includes(q) ||
      service.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const getServiceIcon = (iconName: string) => {
    const iconClass = "w-4 h-4 text-[#D8B45A] transition-transform duration-300 group-hover:scale-110";
    switch (iconName) {
      case 'Heart':
        return <Heart className={iconClass} />;
      case 'HeartHandshake':
        return <HeartHandshake className={iconClass} />;
      case 'Users':
        return <Users className={iconClass} />;
      case 'Baby':
        return <Baby className={iconClass} />;
      case 'Home':
        return <Home className={iconClass} />;
      case 'Compass':
        return <Compass className={iconClass} />;
      case 'Briefcase':
        return <Briefcase className={iconClass} />;
      case 'TrendingUp':
        return <TrendingUp className={iconClass} />;
      case 'Building':
        return <Building className={iconClass} />;
      case 'Building2':
        return <Building2 className={iconClass} />;
      case 'Coins':
        return <Coins className={iconClass} />;
      case 'Plane':
        return <Plane className={iconClass} />;
      case 'Globe':
        return <Globe className={iconClass} />;
      case 'BookMarked':
        return <BookMarked className={iconClass} />;
      case 'Sun':
        return <Sun className={iconClass} />;
      case 'SunMedium':
        return <SunMedium className={iconClass} />;
      case 'User':
        return <User className={iconClass} />;
      case 'BookOpen':
        return <BookOpen className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  const handleImageError = (serviceId: string) => {
    setFailedImages((prev) => ({ ...prev, [serviceId]: true }));
  };

  const faqs = copy.faqs;

  return (
    <div id="services-page-root" className="w-full bg-[#FAF8F3] text-[#241B2F] pb-16">
      
      {/* 0. Premium HD Cosmic Astrology Banner */}
      <PageBanner
        id="services-page-banner"
        image={PAGE_BANNERS.services.image}
        images={PAGE_BANNERS.services.images}
        badge={PAGE_BANNERS.services.badge}
        title={copy.bannerTitle}
        subtitle={copy.bannerSubtitle}
        englishTitle={PAGE_BANNERS.services.englishTitle}
        description={copy.bannerDesc}
        objectPosition={PAGE_BANNERS.services.objectPosition}
        breadcrumbs={[
          { label: 'Home', onClick: onNavigateHome },
          { label: copy.breadcrumb, isActive: true },
        ]}
      >
        {/* Quick Trust Highlights within banner */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-[#FAF8F3] font-medium">
          <div className="flex items-center gap-1.5 bg-[#3B246B]/80 backdrop-blur-xs px-3.5 py-1.5 rounded-lg border border-[#D8B45A]/40 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-[#D8B45A]" />
            <span>{copy.trust1}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#3B246B]/80 backdrop-blur-xs px-3.5 py-1.5 rounded-lg border border-[#D8B45A]/40 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-[#D8B45A]" />
            <span>{copy.trust2}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#3B246B]/80 backdrop-blur-xs px-3.5 py-1.5 rounded-lg border border-[#D8B45A]/40 shadow-xs">
            <Clock className="w-4 h-4 text-[#D8B45A]" />
            <span>{copy.trust3}</span>
          </div>
        </div>
      </PageBanner>

      {/* Spacing before featured cards */}
      <div className="pt-8 sm:pt-10" />

      {/* 2. Top Highlighted Featured Services (3 Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D8B45A]/15 border border-[#D8B45A]/40 text-xs font-bold text-[#B88A2A] uppercase tracking-wider font-cinzel">
            <Star className="w-3.5 h-3.5 text-[#B88A2A] fill-[#B88A2A]" />
            <span>{copy.featuredBadge}</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F] mt-2">
            {copy.featuredHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Featured 1: Kundli Analysis */}
          <div className="group transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl hover:border-[#D8B45A] rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#FAF8F3] border-2 border-[#D8B45A] p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#D8B45A] text-[#241B2F] text-[11px] font-extrabold flex items-center gap-1 shadow-xs">
              <Star className="w-3 h-3 fill-current" />
              <span>FEATURED</span>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#5B3FA8]/10 border border-[#5B3FA8]/20 flex items-center justify-center text-[#5B3FA8] mb-4 transition-transform duration-300 group-hover:scale-110">
                <BookMarked className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors">
                Kundli Analysis
              </h3>
              <p className="text-xs font-semibold text-[#B88A2A] uppercase tracking-wider mt-0.5 font-cinzel">
                Birth Chart & Horoscope Analysis
              </p>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-3 leading-relaxed">
                जन्म कुंडली और ग्रहों की स्थिति को समझने के लिए comprehensive detailed consultation। 12 भावों और 9 ग्रहों का समग्र अध्ययन।
              </p>
              <div className="mt-4 space-y-1.5 pt-3 border-t border-[#E7DED0]">
                <div className="flex items-center gap-2 text-xs text-[#3B246B]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" />
                  <span>दशा, महादशा व गोचर प्रभाव</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#3B246B]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" />
                  <span>ग्रह दोष एवं सात्विक वैदिक उपाय</span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E7DED0] flex items-center gap-3">
              <button
                onClick={() => onOpenConsultation('Kundli Analysis')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{copy.askBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D8B45A]" />
              </button>
              <a
                href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
                  '🙏 प्रणाम पंडित जी, मुझे "Kundli Analysis" के बारे में परामर्श चाहिए।'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#15803D] hover:bg-[#22C55E]/20 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="WhatsApp Kundli Analysis"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Featured 2: Marriage & Relationship */}
          <div className="group transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl hover:border-[#D8B45A] rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#FAF8F3] border-2 border-[#D8B45A] p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#D8B45A] text-[#241B2F] text-[11px] font-extrabold flex items-center gap-1 shadow-xs">
              <Star className="w-3 h-3 fill-current" />
              <span>FEATURED</span>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#5B3FA8]/10 border border-[#5B3FA8]/20 flex items-center justify-center text-[#5B3FA8] mb-4 transition-transform duration-300 group-hover:scale-110">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors">
                Marriage & Relationship
              </h3>
              <p className="text-xs font-semibold text-[#B88A2A] uppercase tracking-wider mt-0.5 font-cinzel">
                Love, Compatibility & Married Life
              </p>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-3 leading-relaxed">
                प्रेम संबंध, विवाह, गुण मिलान और married life से जुड़े प्रश्नों पर ज्योतिषीय दृष्टिकोण से व्यक्तिगत एवं स्पष्ट consultation।
              </p>
              <div className="mt-4 space-y-1.5 pt-3 border-t border-[#E7DED0]">
                <div className="flex items-center gap-2 text-xs text-[#3B246B]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" />
                  <span>गुण मिलान एवं ग्रह मैत्री विचार</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#3B246B]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" />
                  <span>आपसी समझ और वैवाहिक स्थिरता</span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E7DED0] flex items-center gap-3">
              <button
                onClick={() => onOpenConsultation('Marriage & Relationship')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{copy.askBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D8B45A]" />
              </button>
              <a
                href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
                  '🙏 प्रणाम पंडित जी, मुझे "Marriage & Relationship" के बारे में परामर्श चाहिए।'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#15803D] hover:bg-[#22C55E]/20 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="WhatsApp Marriage Guidance"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Featured 3: Career & Business */}
          <div className="group transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl hover:border-[#D8B45A] rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#FAF8F3] border-2 border-[#D8B45A] p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#D8B45A] text-[#241B2F] text-[11px] font-extrabold flex items-center gap-1 shadow-xs">
              <Star className="w-3 h-3 fill-current" />
              <span>FEATURED</span>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#5B3FA8]/10 border border-[#5B3FA8]/20 flex items-center justify-center text-[#5B3FA8] mb-4 transition-transform duration-300 group-hover:scale-110">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors">
                Career & Business
              </h3>
              <p className="text-xs font-semibold text-[#B88A2A] uppercase tracking-wider mt-0.5 font-cinzel">
                Growth, Job & Business Strategy
              </p>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-3 leading-relaxed">
                Career direction, professional growth, नौकरी में बदलाव और व्यापारिक निर्णयों को ज्योतिषीय दृष्टिकोण से समझने के लिए guidance।
              </p>
              <div className="mt-4 space-y-1.5 pt-3 border-t border-[#E7DED0]">
                <div className="flex items-center gap-2 text-xs text-[#3B246B]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" />
                  <span>दशम भाव व कर्म स्थान विश्लेषण</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#3B246B]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" />
                  <span>व्यापार व नौकरी में शुभ समयावधि</span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E7DED0] flex items-center gap-3">
              <button
                onClick={() => onOpenConsultation('Career & Business')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{copy.askBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D8B45A]" />
              </button>
              <a
                href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
                  '🙏 प्रणाम पंडित जी, मुझे "Career & Business" के बारे में परामर्श चाहिए।'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#15803D] hover:bg-[#22C55E]/20 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="WhatsApp Career Guidance"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 2.5 Master Service Categories Section (User Prompt Section 5) */}
      <section id="master-categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 pt-4">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#5B3FA8]/10 border border-[#5B3FA8]/20 text-xs font-bold text-[#5B3FA8] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{copy.catalogBadge}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-vedic text-[#241B2F] mt-3">
            {copy.catalogHeading}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#6F6578] leading-relaxed">
            {copy.catalogDesc}
          </p>

          {/* Search bar */}
          <div className="mt-6 max-w-md mx-auto relative">
            <input
              type="text"
              value={serviceSearch}
              onChange={(e) => setServiceSearch(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E7DED0] bg-white text-xs sm:text-sm text-[#241B2F] placeholder-[#8C8295] focus:outline-none focus:ring-2 focus:ring-[#5B3FA8] shadow-2xs"
            />
            <Search className="w-4 h-4 text-[#8C8295] absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Master Category Quick Filter Tabs */}
        <div className="flex items-center sm:flex-wrap sm:justify-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          <button
            onClick={() => setSelectedMasterCat('ALL')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedMasterCat === 'ALL'
                ? 'bg-[#5B3FA8] text-white shadow-sm'
                : 'bg-white text-[#6F6578] border border-[#E7DED0] hover:border-[#5B3FA8]/40'
            }`}
          >
            {copy.allCategoriesBtn}
          </button>
          {MASTER_SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedMasterCat(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedMasterCat === cat.id
                  ? 'bg-[#5B3FA8] text-white shadow-sm'
                  : 'bg-white text-[#6F6578] border border-[#E7DED0] hover:border-[#5B3FA8]/40'
              }`}
            >
              {cat.nameEn}
            </button>
          ))}
        </div>

        {/* Categories Display */}
        <div className="space-y-12">
          {MASTER_SERVICE_CATEGORIES.filter(
            (cat) => selectedMasterCat === 'ALL' || selectedMasterCat === cat.id
          ).map((cat) => {
            // Get services for this category
            const servicesInCat = cat.serviceSlugs
              .map((slug) => SERVICE_DETAILS_MAP[slug])
              .filter(Boolean)
              .filter((srv) => {
                if (!serviceSearch) return true;
                const q = serviceSearch.toLowerCase();
                return (
                  srv.title.toLowerCase().includes(q) ||
                  srv.titleEn.toLowerCase().includes(q) ||
                  srv.heroDescription.toLowerCase().includes(q)
                );
              });

            if (servicesInCat.length === 0 && serviceSearch) {
              return null;
            }

            return (
              <div
                key={cat.id}
                id={`cat-section-${cat.id}`}
                className="bg-white rounded-3xl border border-[#E7DED0] p-6 sm:p-8 shadow-xs"
              >
                {/* Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7DED0]">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A]/40 flex items-center justify-center text-[#5B3FA8] shrink-0">
                      {cat.iconName === 'Heart' && <Heart className="w-6 h-6 text-[#B88A2A]" />}
                      {cat.iconName === 'HeartHandshake' && <HeartHandshake className="w-6 h-6 text-[#B88A2A]" />}
                      {cat.iconName === 'Briefcase' && <Briefcase className="w-6 h-6 text-[#B88A2A]" />}
                      {cat.iconName === 'TrendingUp' && <TrendingUp className="w-6 h-6 text-[#B88A2A]" />}
                      {cat.iconName === 'Sun' && <Sun className="w-6 h-6 text-[#B88A2A]" />}
                      {cat.iconName === 'Hash' && <Hash className="w-6 h-6 text-[#B88A2A]" />}
                      {cat.iconName === 'Compass' && <Compass className="w-6 h-6 text-[#B88A2A]" />}
                      {cat.iconName === 'Sparkles' && <Sparkles className="w-6 h-6 text-[#B88A2A]" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F]">
                          {cat.nameEn} ({cat.name})
                        </h3>
                        <span className="hidden sm:inline px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/50 text-[11px] font-bold text-[#B88A2A]">
                          {cat.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#6F6578] mt-1 leading-relaxed max-w-2xl">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenConsultation(cat.nameEn)}
                    className="self-start sm:self-center px-4 py-2 rounded-xl bg-[#5B3FA8] hover:bg-[#473085] text-white text-xs font-bold shadow-xs whitespace-nowrap transition-colors cursor-pointer"
                  >
                    {copy.consultCatBtn}
                  </button>
                </div>

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-6">
                  {servicesInCat.map((srv) => (
                    <div
                      key={srv.slug}
                      className="group p-5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#5B3FA8]/50 hover:bg-white transition-all shadow-2xs hover:shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-[10px] font-bold text-[#B88A2A] uppercase tracking-wider mb-1">
                          {cat.nameEn}
                        </div>
                        <h4 className="text-base font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
                          {srv.title}
                        </h4>
                        <div className="text-[11px] font-semibold text-[#6F6578] mt-0.5">
                          {srv.titleEn}
                        </div>
                        <p className="text-xs text-[#6F6578] mt-2.5 leading-relaxed line-clamp-3">
                          {srv.heroDescription}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#E7DED0]/60 flex items-center justify-between">
                        <button
                          onClick={() => {
                            if (onSelectServiceSlug) {
                              onSelectServiceSlug(srv.slug);
                            } else {
                              onOpenConsultation(srv.title);
                            }
                          }}
                          className="text-xs font-bold text-[#5B3FA8] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>{copy.readMoreBtn}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <button
                          onClick={() => onOpenConsultation(srv.title)}
                          className="px-3 py-1.5 rounded-lg bg-[#D8B45A]/20 hover:bg-[#D8B45A]/40 text-[#241B2F] font-bold text-[11px] transition-colors cursor-pointer"
                        >
                          {copy.bookNowBtn}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Service Counter & Category Filter System */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        
        {/* Service Counter Notice Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#5B3FA8]/10 text-[#5B3FA8] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold font-vedic text-[#241B2F]">
                  {copy.topicsHeading}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#5B3FA8] text-white text-[11px] font-bold">
                  20 Topics
                </span>
              </div>
              <p className="text-xs text-[#6F6578]">
                {copy.topicsSub}
              </p>
            </div>
          </div>

          <div className="text-xs text-[#6F6578] text-center sm:text-right">
            <span>{copy.showingLabel} </span>
            <strong className="text-[#5B3FA8] font-bold">{filteredServices.length}</strong> / 20
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar justify-start flex-nowrap md:flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer min-h-[42px] shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#5B3FA8] text-[#FFFFFF] shadow-md shadow-[#5B3FA8]/20 border border-[#5B3FA8]'
                  : 'bg-[#FFFFFF] text-[#6F6578] hover:text-[#241B2F] border border-[#E7DED0] hover:border-[#D8B45A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 4. The 20 Services Grid (Desktop: 3 cols, Tablet: 2 cols, Mobile: 1 col) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#E7DED0] p-10 text-center col-span-full">
              <Search className="w-10 h-10 text-[#B88A2A] mx-auto mb-3 opacity-60" />
              <h3 className="text-base font-bold text-[#241B2F]">{copy.noResultsTitle}</h3>
              <p className="text-xs text-[#6F6578] mt-1">
                {serviceSearch ? `"${serviceSearch}"` : ''}
              </p>
              <button
                onClick={() => {
                  setServiceSearch('');
                  setSelectedCategory('ALL');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#5B3FA8] hover:bg-[#473085] text-white font-bold text-xs transition-colors cursor-pointer"
              >
                {copy.noResultsReset}
              </button>
            </div>
          ) : (
            filteredServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl hover:border-[#D8B45A] relative rounded-[22px] bg-[#FFFFFF] border border-[#E7DED0] p-3 sm:p-3.5 flex flex-col justify-between shadow-sm overflow-hidden cursor-pointer"
              onClick={() => {
                if (onSelectServiceSlug) {
                  onSelectServiceSlug(service.id);
                } else {
                  onOpenConsultation(service.title);
                }
              }}
            >
              {/* Top Image Container (Aspect 4:3) */}
              <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-[#241B2F] select-none">
                
                {/* Photographic Image with 1.03x Hover Zoom */}
                {!failedImages[service.id] ? (
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt || service.title}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(service.id)}
                    className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
                  />
                ) : (
                  /* Fallback Elegant Celestial Gradient if image is unavailable */
                  <div className="w-full h-full bg-gradient-to-br from-[#3B246B] via-[#241B2F] to-[#5B3FA8] flex items-center justify-center p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-[#FAF8F3]/10 border border-[#D8B45A]/40 flex items-center justify-center text-[#D8B45A] shadow-inner">
                      {getServiceIcon(service.icon)}
                    </div>
                  </div>
                )}

                {/* Subtle Gradient Overlay at bottom of image for rich legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/90 via-[#241B2F]/30 to-transparent pointer-events-none" />

                {/* Top Badges: Category Label & Number */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#241B2F]/85 backdrop-blur-sm border border-[#D8B45A]/80 text-[10px] font-bold text-[#FAF8F3] tracking-widest uppercase shadow-md">
                    <span className="text-[#D8B45A]">{service.label || 'GUIDANCE'}</span>
                  </span>

                  <span className="px-2 py-0.5 rounded-md bg-[#241B2F]/75 backdrop-blur-sm text-[11px] font-cinzel font-bold text-[#FAF8F3]/90 border border-white/10 shadow-xs">
                    {service.number}
                  </span>
                </div>

                {/* Bottom Overlay inside Image: Icon Badge & English Subtitle */}
                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF8F3]/15 backdrop-blur-md border border-[#D8B45A]/50 flex items-center justify-center shrink-0 shadow-sm">
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className="text-[11px] font-cinzel font-bold text-[#FAF8F3] tracking-wider uppercase drop-shadow-sm truncate">
                    {service.titleEn}
                  </span>
                </div>
              </div>

              {/* Card Body: Title, Hindi Description, Features */}
              <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-xs text-[#6F6578] mt-1.5 leading-relaxed line-clamp-2">
                    {service.description}
                  </p>

                  {/* Bullet Highlights */}
                  {service.features && service.features.length > 0 && (
                    <ul className="mt-3 space-y-1.5 border-t border-[#E7DED0]/70 pt-2.5">
                      {service.features.slice(0, 2).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px] text-[#6F6578]">
                          <span className="w-1 h-1 rounded-full bg-[#B88A2A] mt-1.5 shrink-0" />
                          <span className="line-clamp-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Card Actions: Primary Button "विवरण पढ़ें →" + WhatsApp */}
                <div className="mt-4 pt-3 border-t border-[#E7DED0]/80 flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onSelectServiceSlug) {
                        onSelectServiceSlug(service.id);
                      } else {
                        onOpenConsultation(service.title);
                      }
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white text-xs font-bold transition-all group-hover:shadow-md cursor-pointer min-h-[42px]"
                  >
                    <span>{copy.viewDetailsBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D8B45A] group-hover:translate-x-1 transition-transform" />
                  </button>

                  <a
                    href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
                      `🙏 प्रणाम पंडित जी, मुझे "${service.title}" के बारे में परामर्श चाहिए।`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#15803D] hover:bg-[#22C55E]/20 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
                    aria-label={`Ask on WhatsApp about ${service.title}`}
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )))}
        </div>
      </section>

      {/* 5. Custom Question Section (Directly after all service cards) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="rounded-3xl bg-[#FFFFFF] border-2 border-dashed border-[#D8B45A]/60 p-8 sm:p-10 text-center shadow-md">
          <div className="w-14 h-14 rounded-2xl bg-[#5B3FA8]/10 border border-[#5B3FA8]/20 flex items-center justify-center mx-auto text-[#5B3FA8] mb-4 shadow-xs">
            <Send className="w-6 h-6 text-[#5B3FA8]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
            {copy.customHeading}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#6F6578] max-w-lg mx-auto leading-relaxed">
            {copy.customDesc}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenConsultation('Personal Consultation')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white font-bold text-sm shadow-md shadow-[#5B3FA8]/20 transition-colors cursor-pointer min-h-[44px]"
            >
              <span>{copy.customBtn}</span>
            </button>

            <a
              href={`${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(
                '🙏 प्रणाम पंडित जी, मेरा एक व्यक्तिगत प्रश्न है जिसके लिए मुझे परामर्श चाहिए।'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors min-h-[48px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{copy.waBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. Consultation Process Overview (6 Steps) */}
      <section className="bg-[#F3EEE4]/60 border-y border-[#E7DED0] py-16 mb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#B88A2A] uppercase tracking-widest font-cinzel">
              {copy.stepsBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F] mt-1">
              {copy.stepsHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#554961] mt-2">
              {copy.stepsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {copy.steps.map((st, idx) => (
              <div key={idx} className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E7DED0] relative">
                <span className="text-2xl font-black font-cinzel text-[#8A671F]">0{idx + 1}</span>
                <h3 className="text-base font-bold font-vedic text-[#241B2F] mt-2">{st.title}</h3>
                <p className="text-xs sm:text-sm text-[#554961] mt-1 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Worldwide NRI Timing, WhatsApp Call & Payment Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <NriTrustStrip />
      </section>

      {/* 7. Frequently Asked Questions (Accordion) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-[#5B3FA8] uppercase tracking-widest font-cinzel">
            COMMON QUESTIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F] mt-1">
            {copy.faqHeading}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="bg-[#FFFFFF] rounded-xl border border-[#E7DED0] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-vedic font-bold text-[#241B2F] text-sm sm:text-base hover:text-[#5B3FA8] transition-colors cursor-pointer min-h-[48px]"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#B88A2A] shrink-0" />
                    {faq.q}
                  </span>
                  <span className={`text-lg font-bold transition-transform duration-200 ${isOpen ? 'rotate-45 text-[#5B3FA8]' : 'text-[#6F6578]'}`}>
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#6F6578] leading-relaxed border-t border-[#E7DED0]/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. WhatsApp CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="rounded-3xl bg-gradient-to-br from-[#3B246B] via-[#4A308E] to-[#241B2F] text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-[#F5D77A] tracking-widest uppercase font-cinzel">
              {copy.ctaBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-vedic mt-2 mb-4 leading-tight">
              {copy.ctaHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F3]/80 leading-relaxed mb-8">
              {copy.ctaDesc}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onOpenConsultation()}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#D8B45A] hover:bg-[#C5A045] text-[#241B2F] font-bold text-sm shadow-md transition-colors cursor-pointer min-h-[44px]"
              >
                {copy.ctaFormBtn}
              </button>

              <a
                href={PANDIT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{copy.ctaWaBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Ethical & Legal Disclaimer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-xl bg-[#F3EEE4] border border-[#E7DED0] flex items-start gap-3 text-[#6F6578] text-xs leading-relaxed text-center sm:text-left justify-center">
          <AlertCircle className="w-4 h-4 text-[#B88A2A] shrink-0 mt-0.5 hidden sm:block" />
          <p>
            <strong>Disclaimer:</strong> {copy.disclaimer}
          </p>
        </div>
      </section>

    </div>
  );
};
