import React, { useState } from 'react';
import {
  Phone,
  Mail,
  Instagram,
  MapPin,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { PAGE_BANNERS } from '../data/bannerVisuals';
import { PageBanner } from '../components/PageBanner';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_PAGE_COPY } from '../data/innerPagesTranslations';
import { NriTrustStrip } from '../components/NriTrustStrip';

interface ContactPageProps {
  onOpenConsultation: (topicOrServiceName?: string) => void;
  onNavigateHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onOpenConsultation,
  onNavigateHome,
}) => {
  const { language } = useLanguage();
  const copy = CONTACT_PAGE_COPY[language];

  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickMessage, setQuickMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeWhatsAppUrl, setActiveWhatsAppUrl] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim()) return;

    const text = `🙏 प्रणाम पंडित जी,\n\nनाम: ${quickName}\nफोन/WhatsApp: ${quickPhone || 'N/A'}\nसंदेश: ${quickMessage || 'परामर्श हेतु संपर्क'}`;
    const whatsappUrl = `${PANDIT_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
    setActiveWhatsAppUrl(whatsappUrl);
    setSubmitted(true);
  };

  return (
    <div id="contact-page-root" className="w-full bg-[#FAF8F3] text-[#241B2F] pb-16">
      <PageBanner
        id="contact-page-banner"
        image={PAGE_BANNERS.contact.image}
        images={PAGE_BANNERS.contact.images}
        badge={PAGE_BANNERS.contact.badge}
        title={copy.bannerTitle}
        subtitle={copy.bannerSubtitle}
        englishTitle={PAGE_BANNERS.contact.englishTitle}
        description={copy.bannerDesc}
        objectPosition={PAGE_BANNERS.contact.objectPosition}
        breadcrumbs={[
          { label: 'Home', onClick: onNavigateHome },
          { label: copy.breadcrumb, isActive: true },
        ]}
      />

      <div className="pt-10 sm:pt-14" />

      {/* Primary 4 Contact Channels Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* WhatsApp Direct */}
          <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E7DED0] hover:border-[#15803D] transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F0FDF4] border border-[#15803D]/30 flex items-center justify-center text-[#15803D] mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold text-[#15803D] uppercase tracking-wider font-cinzel">
                {copy.waBadge}
              </span>
              <h2 className="text-lg font-bold font-vedic text-[#241B2F] mt-1">
                {copy.waTitle}
              </h2>
              <p className="text-xs text-[#554961] mt-1 mb-4 leading-relaxed">
                {copy.waDesc}
              </p>
              <p className="font-mono font-bold text-sm text-[#15803D]">
                +91 {PANDIT_INFO.phone}
              </p>
            </div>

            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold transition-colors min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{copy.waBtn}</span>
            </a>
          </div>

          {/* Phone Call */}
          <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E7DED0] hover:border-[#5B3FA8] transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A]/50 flex items-center justify-center text-[#5B3FA8] mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold text-[#B88A2A] uppercase tracking-wider font-cinzel">
                {copy.callBadge}
              </span>
              <h2 className="text-lg font-bold font-vedic text-[#241B2F] mt-1">
                {copy.callTitle}
              </h2>
              <p className="text-xs text-[#6F6578] mt-1 mb-4 leading-relaxed">
                {copy.callDesc}
              </p>
              <p className="font-mono font-bold text-sm text-[#241B2F]">
                +91 {PANDIT_INFO.phone}
              </p>
            </div>

            <a
              href={`tel:+91${PANDIT_INFO.phone}`}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white text-xs sm:text-sm font-bold transition-colors min-h-[48px]"
            >
              <Phone className="w-4 h-4" />
              <span>{copy.callBtn}</span>
            </a>
          </div>

          {/* Email Support */}
          <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E7DED0] hover:border-[#D8B45A] transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] flex items-center justify-center text-[#3B246B] mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold text-[#5B3FA8] uppercase tracking-wider font-cinzel">
                {copy.emailBadge}
              </span>
              <h2 className="text-lg font-bold font-vedic text-[#241B2F] mt-1">
                {copy.emailTitle}
              </h2>
              <p className="text-xs text-[#6F6578] mt-1 mb-4 leading-relaxed">
                {copy.emailDesc}
              </p>
              <p className="font-mono font-semibold text-xs text-[#241B2F] break-all">
                {PANDIT_INFO.email}
              </p>
            </div>

            <a
              href={`mailto:${PANDIT_INFO.email}`}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#5B3FA8] text-[#241B2F] hover:text-[#5B3FA8] text-xs sm:text-sm font-bold transition-colors min-h-[48px]"
            >
              <Mail className="w-4 h-4" />
              <span>{copy.emailBtn}</span>
            </a>
          </div>

          {/* Haridwar Location */}
          <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E7DED0] hover:border-[#B88A2A] transition-colors shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A]/50 flex items-center justify-center text-[#B88A2A] mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold text-[#B88A2A] uppercase tracking-wider font-cinzel">
                {copy.locBadge}
              </span>
              <h2 className="text-lg font-bold font-vedic text-[#241B2F] mt-1">
                {copy.locTitle}
              </h2>
              <p className="text-xs text-[#6F6578] mt-1 mb-4 leading-relaxed">
                {copy.locDesc}
              </p>
              <p className="font-semibold text-xs text-[#3B246B]">
                {PANDIT_INFO.locationHindi}
              </p>
            </div>

            <a
              href={PANDIT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A] text-[#241B2F] text-xs sm:text-sm font-bold transition-colors min-h-[48px]"
            >
              <Instagram className="w-4 h-4 text-[#B88A2A]" />
              <span>{copy.instaBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Worldwide NRI Timing, WhatsApp Call & Payment Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <NriTrustStrip />
      </section>

      {/* Quick Message Form & Consultation Hours Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Quick WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-10 shadow-sm">
            <span className="text-xs font-bold text-[#5B3FA8] uppercase tracking-widest font-cinzel">
              {copy.formBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F] mt-1 mb-2">
              {copy.formHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#6F6578] mb-6">
              {copy.formDesc}
            </p>

            {submitted && (
              <div className="p-4 mb-6 rounded-xl bg-[#F0FDF4] border border-[#15803D]/35 text-xs text-[#166534] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#15803D]" />
                  <span>{copy.formSuccess}</span>
                </div>
                {activeWhatsAppUrl && (
                  <a
                    href={activeWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs shrink-0 shadow-xs min-h-[38px]"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{copy.formSendWa}</span>
                  </a>
                )}
              </div>
            )}

            <form onSubmit={handleQuickSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#241B2F] mb-1.5 font-vedic">
                  {copy.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-[#E7DED0] focus:border-[#5B3FA8] focus:ring-2 focus:ring-[#5B3FA8]/20 bg-[#FAF8F3] text-base text-[#241B2F] outline-none transition-all min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#241B2F] mb-1.5 font-vedic">
                  {copy.phoneLabel}
                </label>
                <input
                  type="tel"
                  value={quickPhone}
                  onChange={(e) => setQuickPhone(e.target.value)}
                  placeholder={copy.phonePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-[#E7DED0] focus:border-[#5B3FA8] focus:ring-2 focus:ring-[#5B3FA8]/20 bg-[#FAF8F3] text-base text-[#241B2F] outline-none transition-all min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#241B2F] mb-1.5 font-vedic">
                  {copy.msgLabel}
                </label>
                <textarea
                  rows={4}
                  value={quickMessage}
                  onChange={(e) => setQuickMessage(e.target.value)}
                  placeholder={copy.msgPlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-[#E7DED0] focus:border-[#5B3FA8] focus:ring-2 focus:ring-[#5B3FA8]/20 bg-[#FAF8F3] text-base text-[#241B2F] outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white font-bold text-sm sm:text-base shadow-md transition-colors cursor-pointer min-h-[48px]"
              >
                <Send className="w-4 h-4 text-[#D8B45A]" />
                <span>{copy.submitBtn}</span>
              </button>
            </form>
          </div>

          {/* Right: Availability, Timings & Privacy Commitment */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F3EEE4] border border-[#D8B45A]/50 flex items-center justify-center text-[#5B3FA8]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-vedic font-bold text-base text-[#241B2F]">{copy.hoursTitle}</h3>
                  <span className="text-[11px] text-[#B88A2A] font-semibold">{copy.hoursSub}</span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#6F6578]">
                <div className="flex items-center justify-between pb-2 border-b border-[#E7DED0]/60 gap-2">
                  <span>{copy.morningLabel}</span>
                  <span className="font-bold text-[#241B2F] whitespace-nowrap">09:00 AM – 01:00 PM IST</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E7DED0]/60 gap-2">
                  <span>{copy.eveningLabel}</span>
                  <span className="font-bold text-[#241B2F] whitespace-nowrap">04:00 PM – 10:00 PM IST</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>{copy.wa24Label}</span>
                  <span className="font-bold text-[#15803D] whitespace-nowrap">{copy.wa24Val}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF8F3] rounded-3xl border border-[#D8B45A]/50 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="w-6 h-6 text-[#5B3FA8]" />
                <h3 className="font-vedic font-bold text-base text-[#241B2F]">{copy.privacyTitle}</h3>
              </div>
              <p className="text-xs text-[#6F6578] leading-relaxed mb-4">
                {copy.privacyDesc}
              </p>

              <button
                type="button"
                onClick={() => onOpenConsultation()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D8B45A] hover:bg-[#C5A045] text-[#241B2F] font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer min-h-[48px]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{copy.detailedFormBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
