import React from 'react';
import { Phone, Mail, Instagram, MapPin, Heart, Shield, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { PANDIT_INFO, WEBSITE_INFO } from '../data/astrologyData';
import { AppRoute } from './Navbar';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate?: (route: AppRoute, topic?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const quickLinks: { key: string; label: string; route: AppRoute; path: string }[] = [
    { key: 'home', label: t.footer.links.home, route: 'home', path: '/' },
    { key: 'about', label: t.footer.links.about, route: 'about', path: '/about' },
    { key: 'services', label: t.footer.links.services, route: 'services', path: '/services' },
    { key: 'kundli', label: t.footer.links.kundli, route: 'kundli', path: '/kundli' },
    { key: 'rashifal', label: t.footer.links.rashifal, route: 'rashifal', path: '/rashifal' },
    { key: 'blog', label: t.footer.links.blog, route: 'blog', path: '/blog' },
    { key: 'testimonials', label: t.footer.links.testimonials, route: 'testimonials', path: '/testimonials' },
    { key: 'consultation', label: t.footer.links.consultation, route: 'consultation', path: '/consultation' },
    { key: 'contact', label: t.footer.links.contact, route: 'contact', path: '/contact' },
  ];

  const serviceLinks: { label: string; route: AppRoute; topic?: string; path: string }[] = [
    { label: 'Love & Relationship', route: 'service-detail', topic: 'love-relationship', path: '/services/love-relationship' },
    { label: 'Marriage & Kundli Milan', route: 'service-detail', topic: 'marriage', path: '/services/marriage' },
    { label: 'Career & Education', route: 'service-detail', topic: 'career', path: '/services/career' },
    { label: 'Business & Finance', route: 'service-detail', topic: 'business', path: '/services/business' },
    { label: 'Kundli & Horoscope', route: 'service-detail', topic: 'kundli-analysis', path: '/services/kundli-analysis' },
    { label: 'Numerology (अंक ज्योतिष)', route: 'service-detail', topic: 'numerology', path: '/services/numerology' },
    { label: 'Vastu Consultation', route: 'service-detail', topic: 'home-vastu', path: '/services/home-vastu' },
    { label: 'Palmistry & Other Services', route: 'service-detail', topic: 'palm-reading', path: '/services/palm-reading' },
  ];

  const handleLinkClick = (route: AppRoute, e: React.MouseEvent, topic?: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(route, topic);
    }
  };

  return (
    <footer id="main-footer" className="relative bg-[#FAF8F3] border-t border-[#E7DED0] pt-16 pb-24 md:pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E7DED0]">
          
          {/* Brand & Spiritual Identity */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a
              href="/"
              onClick={(e) => handleLinkClick('home', e)}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-full bg-[#241B2F] border border-[#D8B45A]/80 flex items-center justify-center shadow-xs group-hover:border-[#5B3FA8] transition-colors shrink-0">
                <span className="select-none font-vedic text-lg font-bold text-[#FFDE82] leading-none">ॐ</span>
              </div>
              <div>
                <h3 className="font-cinzel text-lg sm:text-xl font-bold text-[#241B2F] tracking-wider group-hover:text-[#5B3FA8] transition-colors">
                  {WEBSITE_INFO.brandNameUpper}
                </h3>
                <span className="text-xs text-[#B88A2A] font-bold tracking-widest uppercase font-cinzel">
                  VEDIC ASTROLOGY GUIDANCE
                </span>
              </div>
            </a>

            <p className="mt-2.5 text-xs sm:text-sm font-cinzel text-[#5B3FA8] font-bold tracking-wider">
              {WEBSITE_INFO.taglineSubtitle}
            </p>

            <p className="mt-3 text-xs sm:text-sm text-[#6F6578] leading-relaxed max-w-sm">
              {t.footer.bio}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#5B3FA8] font-bold bg-[#F3EEE4] px-3 py-1.5 rounded-lg border border-[#D8B45A]/50 shadow-xs">
              <span>{PANDIT_INFO.spiritualGreeting}</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h4 className="font-cinzel text-xs font-bold text-[#3B246B] uppercase tracking-widest mb-4">
              {t.footer.quickLinksHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#6F6578]">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLinkClick(link.route, e)}
                    className="hover:text-[#5B3FA8] hover:translate-x-0.5 inline-block transition-transform duration-200 cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links Column */}
          <div className="lg:col-span-3">
            <h4 className="font-cinzel text-xs font-bold text-[#3B246B] uppercase tracking-widest mb-4">
              {t.footer.servicesHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#6F6578]">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLinkClick(link.route, e, link.topic)}
                    className="hover:text-[#5B3FA8] hover:translate-x-0.5 inline-block transition-transform duration-200 cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Information */}
          <div className="lg:col-span-3">
            <h4 className="font-cinzel text-xs font-bold text-[#3B246B] uppercase tracking-widest mb-4">
              {t.footer.contactHeading}
            </h4>
            
            <ul className="space-y-3 text-xs sm:text-sm text-[#6F6578]">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#15803D] shrink-0" />
                <a href={PANDIT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#241B2F] font-sans font-medium">
                  +91 {PANDIT_INFO.phone} (WhatsApp)
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#5B3FA8] shrink-0" />
                <a href={`mailto:${PANDIT_INFO.email}`} className="hover:text-[#241B2F] font-medium break-all">
                  {PANDIT_INFO.email}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#B88A2A] shrink-0" />
                <a href={PANDIT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#241B2F] font-medium">
                  {PANDIT_INFO.instagramHandle}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B88A2A] shrink-0" />
                <span className="font-medium">{PANDIT_INFO.locationHindi}</span>
              </li>

              <li className="text-[11px] text-[#5B3FA8] font-semibold bg-[#F3EEE4]/80 border border-[#D8B45A]/35 rounded-lg px-2.5 py-1.5 leading-snug">
                {t.utilityBar.hours}
              </li>
            </ul>

            {/* Social Button */}
            <div className="mt-5">
              <a
                href={PANDIT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#5B3FA8] text-xs font-bold text-[#5B3FA8] transition-colors shadow-xs"
              >
                <Instagram className="w-3.5 h-3.5 text-[#5B3FA8]" />
                <span>{t.footer.followInsta}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Health / Legal Disclaimer Section */}
        <div className="py-6 border-b border-[#E7DED0] text-center">
          <p className="text-[11px] sm:text-xs text-[#6F6578] max-w-4xl mx-auto leading-relaxed">
            <span className="font-bold text-[#3B246B]">{t.footer.disclaimerLabel} </span>
            {t.footer.disclaimerText}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6F6578]">
          <div>
            {t.footer.rights}
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick('privacy', e)}
              className="hover:text-[#5B3FA8] transition-colors underline cursor-pointer"
            >
              {t.footer.privacyPolicy}
            </a>
            <span>•</span>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick('terms', e)}
              className="hover:text-[#5B3FA8] transition-colors underline cursor-pointer"
            >
              {t.footer.terms}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
