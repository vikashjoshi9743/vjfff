import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  MessageSquare,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Heart,
  HeartHandshake,
  Briefcase,
  TrendingUp,
  Sun,
  Hash,
  Compass,
  ArrowRight,
  Globe,
  Check,
} from 'lucide-react';
import { PANDIT_INFO, WEBSITE_INFO } from '../data/astrologyData';
import { MASTER_SERVICE_CATEGORIES } from '../data/categoriesData';
import { useLanguage, LANGUAGE_OPTIONS } from '../context/LanguageContext';

export type AppRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'service-detail'
  | 'kundli'
  | 'rashifal'
  | 'blog'
  | 'blog-detail'
  | 'testimonials'
  | 'consultation'
  | 'contact'
  | 'consultation-success'
  | 'privacy'
  | 'terms'
  | 'not-found';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, topic?: string) => void;
  onSelectCategory?: (categoryId: string) => void;
  onSelectServiceSlug?: (slug: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onSelectCategory,
  onSelectServiceSlug,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, t } = useLanguage();

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll on small viewports when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks: { key: string; label: string; route: AppRoute; path: string; hasDropdown?: boolean; hash?: string }[] = [
    { key: 'home', label: t.nav.home, route: 'home', path: '/' },
    { key: 'services', label: t.nav.services, route: 'services', path: '/services', hasDropdown: true },
    { key: 'kundli', label: t.nav.kundli, route: 'kundli', path: '/kundli' },
    { key: 'rashifal', label: t.nav.rashifal, route: 'rashifal', path: '/rashifal' },
    { key: 'about', label: t.nav.about, route: 'about', path: '/about' },
    { key: 'blog', label: t.nav.blog, route: 'blog', path: '/blog' },
    { key: 'contact', label: t.nav.contact, route: 'contact', path: '/contact' },
  ];

  const handleLinkClick = (route: AppRoute, e?: React.MouseEvent, hash?: string) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
    onNavigate(route);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  };

  const handleCategorySelect = (categoryId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    } else {
      onNavigate('services', categoryId);
    }
  };

  const getCategoryIcon = (iconName: string) => {
    const cls = "w-4 h-4 text-[#B88A2A]";
    switch (iconName) {
      case 'Heart':
        return <Heart className={cls} />;
      case 'HeartHandshake':
        return <HeartHandshake className={cls} />;
      case 'Briefcase':
        return <Briefcase className={cls} />;
      case 'TrendingUp':
        return <TrendingUp className={cls} />;
      case 'Sun':
        return <Sun className={cls} />;
      case 'Hash':
        return <Hash className={cls} />;
      case 'Compass':
        return <Compass className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  return (
    <>
      {/* Topmost Royal Utility Bar */}
      <div className="bg-[#1C1227] text-white text-xs py-1.5 px-3 sm:px-6 lg:px-8 border-b border-[#D8B45A]/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
          <div className="hidden md:flex items-center gap-3 text-[#FAF8F3]/85 whitespace-nowrap overflow-hidden min-w-0 text-[11px]">
            <span className="font-vedic text-[#FFDE82] font-medium truncate">
              {t.utilityBar.ashram}
            </span>
            <span className="text-[#D8B45A]/40" aria-hidden="true">|</span>
            <span className="text-[#FAF8F3]/75">
              {t.utilityBar.hours}
            </span>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-end gap-2 sm:gap-3 w-full sm:w-auto">
            {/* Clear Full-Name Trilingual Language Switcher */}
            <div
              id="header-language-switcher"
              role="group"
              aria-label={t.utilityBar.switchLangAria}
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#2E1853] border border-[#D8B45A]/60 shadow-xs"
            >
              <span className="inline-flex items-center gap-1 pl-2 pr-1 text-[11px] font-semibold text-[#FFDE82] whitespace-nowrap shrink-0">
                <Globe className="w-3.5 h-3.5 text-[#D8B45A]" aria-hidden="true" />
                <span className="hidden lg:inline">{t.utilityBar.switchLangAria}:</span>
              </span>
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-pressed={active}
                    aria-label={opt.ariaLabel}
                    className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer leading-none whitespace-nowrap ${
                      active
                        ? 'bg-[#D8B45A] text-[#1C1227] shadow-sm'
                        : 'text-[#FAF8F3] hover:bg-white/10 hover:text-[#FFDE82]'
                    }`}
                  >
                    {active && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                    <span>{opt.nativeLabel}</span>
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline text-[#D8B45A]/40" aria-hidden="true">|</span>

            <a
              href={`tel:+91${PANDIT_INFO.phone}`}
              className="text-[#FFDE82] hover:text-white font-semibold flex items-center gap-1.5 transition-colors tabular-nums text-[11px] sm:text-xs whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#D8B45A]" />
              <span>+91 7986877465</span>
            </a>

            <span className="hidden xl:inline text-[#D8B45A]/40" aria-hidden="true">|</span>
            <span className="hidden xl:inline text-[#FAF8F3]/75 font-medium text-[11px] whitespace-nowrap">
              {t.utilityBar.confidential}
            </span>
          </div>
        </div>
      </div>

      <header
        id="main-navbar"
        className="sticky top-0 z-50 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E7DED0] py-2.5 transition-colors"
      >
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-1.5 sm:gap-4 xl:gap-3 2xl:gap-6">
          {/* Left Brand Identity */}
          <a
            href="/"
            id="brand-logo-link"
            onClick={(e) => handleLinkClick('home', e)}
            className="flex items-center gap-1.5 sm:gap-2.5 px-1.5 sm:px-2.5 py-1 rounded-xl bg-white/80 border border-[#E7DED0] shadow-2xs group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FA8] min-h-[44px] min-w-0 shrink hover:border-[#D8B45A] transition-all"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#241B2F] border-2 border-[#D8B45A] flex items-center justify-center shadow-xs group-hover:border-[#5B3FA8] transition-colors shrink-0">
              <span className="select-none font-vedic text-sm sm:text-base font-bold text-[#FFDE82] leading-none">ॐ</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-cinzel tracking-wide sm:tracking-wider text-[11px] min-[360px]:text-xs sm:text-base xl:text-sm 2xl:text-base font-extrabold text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors whitespace-nowrap leading-tight">
                {WEBSITE_INFO.brandNameUpper}
              </span>
              <span className="hidden sm:block text-[10px] text-[#8A671F] font-semibold tracking-wider font-cinzel whitespace-nowrap leading-tight">
                {WEBSITE_INFO.taglineSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-2 min-w-0" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive =
                currentRoute === link.route ||
                (link.route === 'services' && currentRoute === 'service-detail') ||
                (link.route === 'blog' && currentRoute === 'blog-detail');

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.key}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      id="nav-services-dropdown-button"
                      onClick={(e) => handleLinkClick('services', e)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          setServicesDropdownOpen(true);
                        } else if (e.key === 'Escape') {
                          setServicesDropdownOpen(false);
                        }
                      }}
                      aria-haspopup="true"
                      aria-expanded={servicesDropdownOpen}
                      className={`px-2.5 2xl:px-3.5 py-1.5 rounded-xl text-[13px] 2xl:text-sm font-bold transition-all min-h-[38px] flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 border ${
                        isActive
                          ? 'bg-[#5B3FA8]/12 text-[#5B3FA8] border-[#5B3FA8]/25 shadow-2xs'
                          : 'text-[#241B2F] border-transparent hover:bg-[#5B3FA8]/8 hover:text-[#5B3FA8]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesDropdownOpen ? 'rotate-180 text-[#5B3FA8]' : 'text-[#8C8295]'
                        }`}
                      />
                    </button>

                    {/* Services Dropdown Menu */}
                    {servicesDropdownOpen && (
                      <div
                        id="services-desktop-dropdown"
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px] z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                      >
                        <div className="bg-white rounded-2xl shadow-xl border border-[#E7DED0] p-4">
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E7DED0]">
                            <span className="text-xs font-bold text-[#B88A2A] uppercase tracking-wider">
                              {t.nav.dropdownTitle}
                            </span>
                            <button
                              onClick={(e) => handleLinkClick('services', e)}
                              className="text-xs font-bold text-[#5B3FA8] hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <span>{t.nav.dropdownViewAll}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {MASTER_SERVICE_CATEGORIES.map((cat) => (
                              <button
                                key={cat.id}
                                onClick={(e) => handleCategorySelect(cat.id, e)}
                                className="group/item flex items-start gap-3 p-2.5 rounded-xl text-left hover:bg-[#FAF8F3] border border-transparent hover:border-[#D8B45A]/30 transition-all cursor-pointer"
                              >
                                <div className="p-2 rounded-lg bg-[#FAF8F3] group-hover/item:bg-white group-hover/item:shadow-2xs border border-[#E7DED0] transition-colors shrink-0">
                                  {getCategoryIcon(cat.iconName)}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#241B2F] group-hover/item:text-[#5B3FA8] transition-colors leading-tight truncate">
                                    {cat.nameEn}
                                  </div>
                                  <div className="text-[11px] text-[#6F6578] truncate mt-0.5">
                                    {cat.name}
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.key}
                  href={link.path}
                  id={`nav-link-${link.key}`}
                  onClick={(e) => handleLinkClick(link.route, e, link.hash)}
                  className={`px-2.5 2xl:px-3.5 py-1.5 rounded-xl text-[13px] 2xl:text-sm font-bold transition-all min-h-[38px] flex items-center whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-[#5B3FA8]/12 text-[#5B3FA8] border-[#5B3FA8]/25 shadow-2xs'
                      : 'text-[#241B2F] border-transparent hover:bg-[#5B3FA8]/8 hover:text-[#5B3FA8]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="navbar-whatsapp-button"
              className="inline-flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-2 rounded-xl text-xs font-semibold text-[#166534] bg-[#22C55E]/10 border border-[#22C55E]/30 hover:bg-[#22C55E]/20 transition-colors focus:outline-none min-h-[40px] whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              id="navbar-primary-cta"
              onClick={(e) => handleLinkClick('consultation', e as any)}
              className="inline-flex items-center gap-1.5 px-3 2xl:px-4 py-2 rounded-xl text-[13px] 2xl:text-sm font-semibold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] shadow-sm transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4 text-[#D8B45A] shrink-0" />
              <span>{t.nav.consultBtn}</span>
            </button>
          </div>

          {/* Mobile & Tablet Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden shrink-0">
            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden p-2.5 rounded-xl text-[#15803D] bg-[#F0FDF4] border border-[#15803D]/35 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Contact on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              id="mobile-menu-toggle-button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-[#241B2F] bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#D8B45A] focus:outline-none shadow-sm min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden bg-[#FFFFFF]/98 backdrop-blur-xl border-b border-[#E7DED0] px-5 pt-3 pb-6 mt-2.5 shadow-xl transition-all max-h-[85vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E7DED0]">
            <span className="text-xs text-[#B88A2A] font-semibold tracking-wider">
              {PANDIT_INFO.name} • {PANDIT_INFO.experienceBadge}
            </span>
            <span className="text-xs text-[#6F6578]">{PANDIT_INFO.locationHindi}</span>
          </div>

          {/* Mobile Drawer Language Selector with Full Native Names */}
          <div className="mb-3 pb-3 border-b border-[#E7DED0]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#3B246B] mb-2">
              <Globe className="w-4 h-4 text-[#B88A2A]" />
              <span>{t.nav.readLangLabel}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-pressed={active}
                    className={`py-2.5 px-2 rounded-xl text-sm font-bold border transition-all cursor-pointer inline-flex items-center justify-center gap-1 ${
                      active
                        ? 'bg-[#241B2F] text-[#FFDE82] border-[#D8B45A] shadow-sm'
                        : 'bg-[#FAF8F3] text-[#241B2F] border-[#E7DED0] hover:border-[#D8B45A]/60'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 stroke-[3] text-[#D8B45A]" aria-hidden="true" />}
                    <span>{opt.nativeLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive =
                currentRoute === link.route ||
                (link.route === 'services' && currentRoute === 'service-detail') ||
                (link.route === 'blog' && currentRoute === 'blog-detail');

              if (link.hasDropdown) {
                return (
                  <div key={link.key} className="flex flex-col">
                    <div className="flex items-center justify-between rounded-xl">
                      <a
                        href={link.path}
                        onClick={(e) => handleLinkClick('services', e)}
                        className={`flex-1 px-3.5 py-2.5 rounded-l-xl text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                          isActive
                            ? 'text-[#5B3FA8] bg-[#F3EEE4] font-bold'
                            : 'text-[#241B2F] hover:bg-[#FAF8F3]'
                        }`}
                      >
                        {link.label}
                      </a>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="px-3 py-2.5 rounded-r-xl text-[#8C8295] hover:text-[#5B3FA8] hover:bg-[#FAF8F3] min-h-[44px] flex items-center justify-center cursor-pointer"
                        aria-label="Toggle services categories"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesOpen ? 'rotate-180 text-[#5B3FA8]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="pl-4 pr-1 py-2 space-y-1 bg-[#FAF8F3] rounded-xl my-1 border border-[#E7DED0]">
                        <button
                          onClick={(e) => handleLinkClick('services', e)}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-[#5B3FA8] hover:underline flex items-center justify-between"
                        >
                          <span>{t.nav.allServicesMobile}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        {MASTER_SERVICE_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={(e) => handleCategorySelect(cat.id, e)}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-[#241B2F] hover:bg-white hover:text-[#5B3FA8] transition-colors flex items-center justify-between"
                          >
                            <span>{cat.nameEn} ({cat.name})</span>
                            <ChevronRight className="w-3 h-3 text-[#8C8295]" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.key}
                  href={link.path}
                  id={`mobile-nav-${link.key}`}
                  onClick={(e) => handleLinkClick(link.route, e, link.hash)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                    isActive
                      ? 'text-[#5B3FA8] bg-[#F3EEE4] border border-[#D8B45A]/40 font-bold'
                      : 'text-[#241B2F] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Drawer Actions */}
          <div className="mt-5 pt-4 border-t border-[#E7DED0] space-y-3">
            <button
              id="mobile-drawer-consultation-cta"
              onClick={(e) => handleLinkClick('consultation', e as any)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] shadow-md shadow-[#5B3FA8]/20 cursor-pointer min-h-[44px]"
            >
              <Sparkles className="w-4 h-4 text-[#D8B45A]" />
              <span>{t.nav.consultBtnMobile}</span>
            </button>

            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="mobile-drawer-whatsapp-cta"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-[#15803D] bg-[#F0FDF4] border border-[#15803D]/35 min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.nav.whatsappMobile} ({PANDIT_INFO.phone})</span>
            </a>
          </div>
        </div>
      )}
    </header>
    </>
  );
};
