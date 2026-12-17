import React from 'react';
import { Phone, Mail, MapPin, Instagram, MessageSquare, Send, Sparkles, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { useLanguage } from '../context/LanguageContext';
import { NriTrustStrip } from './NriTrustStrip';

interface ContactSectionProps {
  onNavigateContact?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigateContact }) => {
  const { t } = useLanguage();
  return (
    <section id="contact-preview" className="relative py-6 lg:py-8 bg-[#FAF8F3] overflow-hidden border-t border-[#E7DED0]/70">
      {/* Ambient glows */}
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-[#5B3FA8]/5 blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-[#D8B45A]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EEE4] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-4 shadow-sm">
            <Phone className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{t.contactSection.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F]">
            <span className="gold-gradient-text">{t.contactSection.heading}</span>
          </h2>

          <p className="mt-3 text-base text-[#6F6578]">
            {t.contactSection.subtitle}
          </p>
        </div>

        {/* 4 Contact Info Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* 1. WhatsApp */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#15803D]/30 hover:border-[#15803D]/60 transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#15803D] mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <span className="text-xs font-cinzel font-bold text-[#15803D] uppercase tracking-wider">
                WhatsApp Chat
              </span>
              <h3 className="text-xl font-bold font-sans text-[#241B2F] mt-1">
                +91 {PANDIT_INFO.phone}
              </h3>
              <p className="text-xs text-[#6F6578] mt-2">
                {t.contactSection.waDesc}
              </p>
            </div>
            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#FFFFFF] bg-[#15803D] hover:bg-[#166534] transition-colors shadow-sm min-h-[44px]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t.contactSection.waBtn}</span>
            </a>
          </div>

          {/* 2. Email */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#5B3FA8] transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#F3EEE4] border border-[#D8B45A]/40 flex items-center justify-center text-[#5B3FA8] mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-xs font-cinzel font-bold text-[#B88A2A] uppercase tracking-wider">
                Email Address
              </span>
              <h3 className="text-sm font-bold text-[#241B2F] mt-1 break-all">
                {PANDIT_INFO.email}
              </h3>
              <p className="text-xs text-[#6F6578] mt-2">
                {t.contactSection.emailDesc}
              </p>
            </div>
            <a
              href={`mailto:${PANDIT_INFO.email}`}
              className="mt-5 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] transition-colors shadow-sm min-h-[44px]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.contactSection.emailBtn}</span>
            </a>
          </div>

          {/* 3. Location */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#D8B45A] transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#F3EEE4] border border-[#D8B45A]/40 flex items-center justify-center text-[#B88A2A] mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-xs font-cinzel font-bold text-[#B88A2A] uppercase tracking-wider">
                Location
              </span>
              <h3 className="text-lg font-bold font-vedic text-[#241B2F] mt-1">
                {PANDIT_INFO.locationHindi}
              </h3>
              <p className="text-xs text-[#6F6578] mt-2">
                {t.contactSection.locDesc}
              </p>
            </div>
            <div className="mt-5 py-2.5 px-4 rounded-xl text-xs font-bold text-center text-[#B88A2A] bg-[#FAF8F3] border border-[#D8B45A]/40 min-h-[44px] flex items-center justify-center">
              {t.contactSection.locBtn}
            </div>
          </div>

          {/* 4. Instagram */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#5B3FA8] transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#F3EEE4] border border-[#5B3FA8]/20 flex items-center justify-center text-[#5B3FA8] mb-4">
                <Instagram className="w-6 h-6" />
              </div>
              <span className="text-xs font-cinzel font-bold text-[#B88A2A] uppercase tracking-wider">
                Instagram Page
              </span>
              <h3 className="text-base font-bold text-[#241B2F] mt-1">
                {PANDIT_INFO.instagramHandle}
              </h3>
              <p className="text-xs text-[#6F6578] mt-2">
                {t.contactSection.instaDesc}
              </p>
            </div>
            <a
              href={PANDIT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#5B3FA8] bg-[#FAF8F3] hover:bg-[#F3EEE4] border border-[#5B3FA8]/30 transition-colors min-h-[44px]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{t.contactSection.instaBtn}</span>
            </a>
          </div>

        </div>

        {/* India, Punjab & Worldwide NRI Clarity Strip */}
        <NriTrustStrip className="max-w-5xl mx-auto mb-10" />

        {/* Large Premium Contact Action Banner */}
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border-2 border-[#D8B45A]/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-xs font-cinzel text-[#B88A2A] font-bold tracking-wider">
              {t.contactSection.bannerKicker}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F] mt-1">
              {t.contactSection.bannerTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#6F6578] mt-1">
              {t.contactSection.bannerDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {onNavigateContact && (
              <button
                onClick={onNavigateContact}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] shadow-md shadow-[#5B3FA8]/20 transition-all cursor-pointer min-h-[44px]"
              >
                <span>{t.contactSection.contactPageBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-large-whatsapp-btn"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#15803D] hover:bg-[#166534] shadow-md shadow-[#15803D]/20 transition-all min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
