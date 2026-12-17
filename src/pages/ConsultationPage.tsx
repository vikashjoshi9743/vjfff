import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Sparkles,
  User,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Instagram,
  ShieldCheck,
  FileText,
  Globe,
  Copy,
  Check,
  RotateCcw,
  Info,
} from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { PORTRAIT_IMAGES } from '../data/portraitVisuals';
import { PAGE_BANNERS } from '../data/bannerVisuals';
import { PageBanner } from '../components/PageBanner';
import { useLanguage } from '../context/LanguageContext';
import { CONSULTATION_PAGE_COPY } from '../data/innerPagesTranslations';
import { NriTrustStrip } from '../components/NriTrustStrip';
import { generateWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsappHelper';

interface ConsultationPageProps {
  initialTopic?: string;
  onNavigateHome?: () => void;
  onNavigateServices?: () => void;
  onNavigatePrivacy?: () => void;
}

export const CONSULTATION_TOPICS = [
  { id: 'love-relationship', label: 'प्रेम एवं Relationship (Love & Relationship)' },
  { id: 'marriage-life', label: 'विवाह एवं कुंडली मिलान (Marriage & Milan)' },
  { id: 'career-job', label: 'करियर एवं नौकरी (Career & Job)' },
  { id: 'business-finance', label: 'व्यापार एवं धन (Business & Finance)' },
  { id: 'kundli-grah-dosh', label: 'संपूर्ण कुंडली विश्लेषण (Kundli Analysis)' },
  { id: 'vastu-consultation', label: 'वास्तु परामर्श (Vastu Consultation)' },
  { id: 'other', label: 'अन्य वैदिक विषय (Other)' },
];

export const ConsultationPage: React.FC<ConsultationPageProps> = ({
  initialTopic,
  onNavigateHome,
  onNavigateServices,
  onNavigatePrivacy,
}) => {
  const { language, t } = useLanguage();
  const copy = CONSULTATION_PAGE_COPY[language];

  const [formData, setFormData] = useState({
    fullName: '',
    preferredContactMethod: 'whatsapp' as 'whatsapp' | 'phone' | 'email',
    contactDetail: '',
    dob: '',
    birthTime: '',
    birthTimeUnknown: false,
    birthPlace: '',
    country: 'India',
    consultationTopic: CONSULTATION_TOPICS[0].label,
    question: '',
    shareKundliInfo: 'No',
    consentGiven: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [handoffReady, setHandoffReady] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (initialTopic) {
      const matched = CONSULTATION_TOPICS.find(
        (topic) =>
          topic.id === initialTopic ||
          topic.label.toLowerCase().includes(initialTopic.toLowerCase())
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, consultationTopic: matched.label }));
      }
    }

    try {
      const draftStr = localStorage.getItem('pandit_sarwan_draft');
      if (draftStr) {
        const draft = JSON.parse(draftStr);
        setFormData((prev) => ({
          ...prev,
          fullName: draft.fullName || prev.fullName,
          dob: draft.dob || prev.dob,
          birthTime: draft.birthTime || prev.birthTime,
          birthTimeUnknown: Boolean(draft.birthTimeUnknown),
          birthPlace: draft.birthPlace || prev.birthPlace,
          country: draft.country || prev.country,
          question: draft.question || prev.question,
        }));
      }
    } catch {
      // Ignore draft errors
    }
  }, [initialTopic]);

  const clearError = (name: string) => {
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    clearError(name);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = t.birthForm.errors.name;
    }

    if (formData.preferredContactMethod === 'email') {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactDetail.trim());
      if (!emailOk) {
        newErrors.contactDetail = t.birthForm.errors.contactEmail;
      }
    } else {
      const cleanMobile = formData.contactDetail.replace(/\D/g, '');
      if (cleanMobile.length < 7 || cleanMobile.length > 15) {
        newErrors.contactDetail = t.birthForm.errors.contactPhone;
      }
    }

    if (!formData.dob.trim()) {
      newErrors.dob = t.birthForm.errors.dob;
    }
    if (!formData.birthTimeUnknown && !formData.birthTime.trim()) {
      newErrors.birthTime = t.birthForm.errors.tob;
    }
    if (!formData.birthPlace.trim()) {
      newErrors.birthPlace = t.birthForm.errors.pob;
    }
    if (!formData.country.trim()) {
      newErrors.country = t.birthForm.errors.country;
    }
    if (!formData.question.trim() || formData.question.trim().length < 10) {
      newErrors.question = t.birthForm.errors.concern;
    }
    if (!formData.consentGiven) {
      newErrors.consentGiven = t.birthForm.errors.consent;
    }

    setErrors(newErrors);
    return {
      isValid: Object.keys(newErrors).length === 0,
      firstErrorKey: Object.keys(newErrors)[0],
    };
  };

  const formattedMessage = generateWhatsAppMessage({
    name: formData.fullName,
    dateOfBirth: formData.dob,
    birthTime: formData.birthTime,
    birthTimeUnknown: formData.birthTimeUnknown,
    birthPlace: formData.birthPlace,
    country: formData.country,
    consultationTopic: formData.consultationTopic,
    question: formData.question,
    preferredContactMethod: formData.preferredContactMethod,
    whatsapp: formData.preferredContactMethod !== 'email' ? formData.contactDetail : undefined,
    email: formData.preferredContactMethod === 'email' ? formData.contactDetail : undefined,
  });

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { isValid, firstErrorKey } = validate();
    if (!isValid) {
      if (firstErrorKey) {
        const el = document.getElementById(`field-${firstErrorKey}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    try {
      localStorage.setItem(
        'pandit_sarwan_consultation',
        JSON.stringify({
          name: formData.fullName.trim(),
          fullName: formData.fullName.trim(),
          dob: formData.dob.trim(),
          dateOfBirth: formData.dob.trim(),
          birthTime: formData.birthTimeUnknown ? 'Unknown' : formData.birthTime.trim(),
          birthPlace: formData.birthPlace.trim(),
          country: formData.country.trim(),
          consultationTopic: formData.consultationTopic,
          question: formData.question.trim(),
          submittedAt: new Date().toISOString(),
          whatsappUrl,
          messageText: formattedMessage,
        })
      );
    } catch {
      // Ignore storage error
    }

    setHandoffReady(true);
    window.scrollTo({ top: 240, behavior: 'smooth' });
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(formattedMessage);
    setCopiedMessage(true);
    window.setTimeout(() => setCopiedMessage(false), 2500);
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigatePrivacy) {
      onNavigatePrivacy();
    } else {
      window.history.pushState({ route: 'privacy' }, '', '/privacy');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleBackToServices = () => {
    if (onNavigateServices) {
      onNavigateServices();
    } else if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <div id="consultation-page-wrapper" className="min-h-screen bg-[#FAF8F3] text-[#241B2F] pb-20 relative">
      <PageBanner
        id="consultation-page-banner"
        image={PAGE_BANNERS.consultation.image}
        images={PAGE_BANNERS.consultation.images}
        badge={PAGE_BANNERS.consultation.badge}
        title={copy.bannerTitle}
        subtitle={copy.bannerSubtitle}
        englishTitle={PAGE_BANNERS.consultation.englishTitle}
        description={copy.bannerDesc}
        objectPosition={PAGE_BANNERS.consultation.objectPosition}
        breadcrumbs={[
          { label: 'Home', onClick: onNavigateHome },
          {
            label: language === 'en' ? 'Services' : language === 'pa' ? 'ਸੇਵਾਵਾਂ' : 'सेवाएँ (Services)',
            onClick: onNavigateServices,
          },
          { label: copy.breadcrumb, isActive: true },
        ]}
      >
        <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 px-4 py-2 rounded-xl bg-[#3B246B]/85 border border-[#D8B45A]/50 text-xs text-[#FAF8F3] font-bold font-cinzel tracking-wider">
          <span>30+ YEARS EXP</span>
          <span className="text-[#D8B45A]">·</span>
          <span>Ph.D. SANSKRIT</span>
          <span className="text-[#D8B45A]">·</span>
          <span>HARIDWAR</span>
        </div>
      </PageBanner>

      <div className="pt-8 sm:pt-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-4">
          {/* LEFT COLUMN: FORM OR REVIEWED WHATSAPP HANDOFF */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#E7DED0] rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg relative overflow-hidden">
              <div className="mb-7">
                <span className="text-xs font-cinzel font-bold text-[#8A671F] uppercase tracking-wider block">
                  CONSULTATION ENQUIRY
                </span>
                <h2 className="text-2xl font-bold font-vedic text-[#241B2F] mt-1">
                  {copy.formHeading}
                </h2>
                <p className="text-xs sm:text-sm text-[#554961] mt-1">
                  {copy.formDesc}
                </p>
                <p className="mt-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F3EEE4] border border-[#D8B45A]/50 text-xs font-semibold text-[#3B246B]">
                  <Info className="w-4 h-4 text-[#B88A2A] shrink-0" />
                  <span>{t.birthForm.feeNotice}</span>
                </p>
              </div>

              {handoffReady ? (
                <div
                  id="consultation-handoff-ready"
                  className="p-5 sm:p-7 rounded-2xl bg-[#FAF8F3] border border-[#15803D]/40 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#15803D] shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F]">
                        {t.birthForm.submittedTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#554961] mt-1 leading-relaxed">
                        {t.birthForm.submittedDesc}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#FFFFFF] border border-[#E7DED0] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7DED0]">
                      <span className="text-xs font-bold text-[#3B246B] uppercase">
                        {t.birthForm.previewLabel}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F3] border border-[#E7DED0] text-xs font-bold text-[#5B3FA8] cursor-pointer"
                      >
                        {copiedMessage ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#15803D]" />
                            <span className="text-[#15803D]">{t.birthForm.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.birthForm.copyBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs sm:text-sm text-[#241B2F] whitespace-pre-wrap font-sans leading-relaxed select-all">
                      {formattedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md min-h-[48px]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{t.birthForm.sendWaBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setHandoffReady(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#5B3FA8] text-xs sm:text-sm font-semibold text-[#241B2F] cursor-pointer min-h-[48px]"
                    >
                      <RotateCcw className="w-4 h-4 text-[#5B3FA8]" />
                      <span>{t.birthForm.refillBtn}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Full Name */}
                  <div id="field-fullName">
                    <label htmlFor="fullName" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                      {t.birthForm.nameLabel} <span className="text-[#DC2626]">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#B88A2A]">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder={t.birthForm.namePlaceholder}
                        className={`w-full pl-10 pr-4 min-h-[48px] rounded-xl bg-[#FAF8F3] border ${
                          errors.fullName ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                        } text-sm text-[#241B2F]`}
                      />
                    </div>
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* DOB & Time + Unknown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-dob">
                      <label htmlFor="dob" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                        {t.birthForm.dobLabel} <span className="text-[#DC2626]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#B88A2A]">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <input
                          type="date"
                          id="dob"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 min-h-[48px] rounded-xl bg-[#FAF8F3] border ${
                            errors.dob ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                          } text-sm text-[#241B2F]`}
                        />
                      </div>
                      {errors.dob && (
                        <p role="alert" className="mt-1.5 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.dob}</span>
                        </p>
                      )}
                    </div>

                    <div id="field-birthTime">
                      <label htmlFor="birthTime" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                        {t.birthForm.tobLabel}{' '}
                        {!formData.birthTimeUnknown && <span className="text-[#DC2626]">*</span>}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5B3FA8]">
                          <Clock className="w-4 h-4" />
                        </div>
                        <input
                          type="time"
                          id="birthTime"
                          name="birthTime"
                          disabled={formData.birthTimeUnknown}
                          value={formData.birthTimeUnknown ? '' : formData.birthTime}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 min-h-[48px] rounded-xl border ${
                            formData.birthTimeUnknown
                              ? 'bg-[#F3EEE4] border-[#E7DED0] text-[#6F6578] opacity-70 cursor-not-allowed'
                              : errors.birthTime
                              ? 'bg-[#FEF2F2] border-[#DC2626]'
                              : 'bg-[#FAF8F3] border-[#E7DED0] focus:border-[#5B3FA8]'
                          } text-sm text-[#241B2F]`}
                        />
                      </div>
                      <label className="mt-1.5 inline-flex items-center gap-2 text-xs font-semibold text-[#5B3FA8] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.birthTimeUnknown}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              birthTimeUnknown: e.target.checked,
                              birthTime: e.target.checked ? '' : prev.birthTime,
                            }));
                            clearError('birthTime');
                          }}
                          className="w-4 h-4 rounded-sm border-[#E7DED0] text-[#5B3FA8]"
                        />
                        <span>{t.birthForm.tobUnknownLabel}</span>
                      </label>
                      {errors.birthTime && (
                        <p role="alert" className="mt-1 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.birthTime}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Birth Place & Country */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-birthPlace">
                      <label htmlFor="birthPlace" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                        {t.birthForm.pobLabel} <span className="text-[#DC2626]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#B88A2A]">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          id="birthPlace"
                          name="birthPlace"
                          value={formData.birthPlace}
                          onChange={handleChange}
                          placeholder={t.birthForm.pobPlaceholder}
                          className={`w-full pl-10 pr-4 min-h-[48px] rounded-xl bg-[#FAF8F3] border ${
                            errors.birthPlace ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                          } text-sm text-[#241B2F]`}
                        />
                      </div>
                      {errors.birthPlace && (
                        <p role="alert" className="mt-1.5 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.birthPlace}</span>
                        </p>
                      )}
                    </div>

                    <div id="field-country">
                      <label htmlFor="country" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                        {t.birthForm.countryLabel} <span className="text-[#DC2626]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5B3FA8]">
                          <Globe className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          placeholder={t.birthForm.countryPlaceholder}
                          className={`w-full pl-10 pr-4 min-h-[48px] rounded-xl bg-[#FAF8F3] border ${
                            errors.country ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                          } text-sm text-[#241B2F]`}
                        />
                      </div>
                      {errors.country && (
                        <p role="alert" className="mt-1.5 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.country}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Category */}
                  <div id="field-consultationTopic">
                    <label htmlFor="consultationTopic" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                      {t.birthForm.categoryLabel} <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      id="consultationTopic"
                      name="consultationTopic"
                      value={formData.consultationTopic}
                      onChange={handleChange}
                      className="w-full px-4 min-h-[48px] rounded-xl bg-[#FAF8F3] border border-[#E7DED0] focus:border-[#5B3FA8] text-sm text-[#241B2F] cursor-pointer"
                    >
                      {CONSULTATION_TOPICS.map((topic) => (
                        <option key={topic.id} value={topic.label}>
                          {topic.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Question */}
                  <div id="field-question">
                    <label htmlFor="question" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                      {t.birthForm.concernLabel} <span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      id="question"
                      name="question"
                      rows={4}
                      value={formData.question}
                      onChange={handleChange}
                      placeholder={t.birthForm.concernPlaceholder}
                      className={`w-full p-4 min-h-[120px] rounded-xl bg-[#FAF8F3] border ${
                        errors.question ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                      } text-sm text-[#241B2F] resize-y`}
                    />
                    {errors.question && (
                      <p role="alert" className="mt-1.5 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.question}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Contact Method & Contact Input */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                        {t.birthForm.contactMethodLabel} <span className="text-[#DC2626]">*</span>
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['whatsapp', 'phone', 'email'] as const).map((method) => {
                          const active = formData.preferredContactMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, preferredContactMethod: method }));
                                clearError('contactDetail');
                              }}
                              className={`py-2.5 px-2 rounded-xl text-xs font-bold border cursor-pointer min-h-[48px] ${
                                active
                                  ? 'bg-[#5B3FA8] text-white border-[#5B3FA8]'
                                  : 'bg-[#FAF8F3] text-[#241B2F] border-[#E7DED0]'
                              }`}
                            >
                              {t.birthForm.contactMethods[method]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div id="field-contactDetail">
                      <label htmlFor="contactDetail" className="block text-xs sm:text-sm font-bold text-[#241B2F] mb-1.5">
                        {formData.preferredContactMethod === 'email'
                          ? t.birthForm.contactDetailLabelEmail
                          : t.birthForm.contactDetailLabelPhone}{' '}
                        <span className="text-[#DC2626]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#15803D]">
                          {formData.preferredContactMethod === 'email' ? (
                            <Mail className="w-4 h-4 text-[#5B3FA8]" />
                          ) : (
                            <Phone className="w-4 h-4" />
                          )}
                        </div>
                        <input
                          type={formData.preferredContactMethod === 'email' ? 'email' : 'tel'}
                          id="contactDetail"
                          name="contactDetail"
                          value={formData.contactDetail}
                          onChange={handleChange}
                          placeholder={
                            formData.preferredContactMethod === 'email'
                              ? t.birthForm.contactDetailPlaceholderEmail
                              : t.birthForm.contactDetailPlaceholderPhone
                          }
                          className={`w-full pl-10 pr-4 min-h-[48px] rounded-xl bg-[#FAF8F3] border ${
                            errors.contactDetail ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                          } text-sm text-[#241B2F]`}
                        />
                      </div>
                      {errors.contactDetail && (
                        <p role="alert" className="mt-1.5 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.contactDetail}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Consent */}
                  <div id="field-consentGiven" className="pt-3 border-t border-[#E7DED0]">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        id="consentGiven"
                        name="consentGiven"
                        checked={formData.consentGiven}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, consentGiven: e.target.checked }));
                          clearError('consentGiven');
                        }}
                        className="w-4 h-4 mt-0.5 rounded-sm border-[#E7DED0] text-[#5B3FA8]"
                      />
                      <span className="text-xs sm:text-sm text-[#241B2F] leading-relaxed">
                        {t.birthForm.consentPrefix}{' '}
                        <a
                          href="/privacy"
                          onClick={handlePrivacyClick}
                          className="text-[#5B3FA8] font-bold underline hover:text-[#3B246B]"
                        >
                          {t.birthForm.privacyPolicyLink}
                        </a>
                        {t.birthForm.consentSuffix} <span className="text-[#DC2626]">*</span>
                      </span>
                    </label>
                    {errors.consentGiven && (
                      <p role="alert" className="mt-1.5 text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.consentGiven}</span>
                      </p>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="pt-3 flex flex-col sm:flex-row items-center gap-4">
                    <button
                      type="submit"
                      id="submit-consultation-whatsapp-btn"
                      className="w-full sm:flex-1 min-h-[48px] py-3.5 px-6 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{t.birthForm.submitBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBackToServices}
                      className="w-full sm:w-auto min-h-[48px] py-3.5 px-6 rounded-xl bg-[#FAF8F3] hover:bg-[#F3EEE4] border border-[#E7DED0] text-xs sm:text-sm font-semibold text-[#241B2F] hover:text-[#5B3FA8] transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{copy.backBtn}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#D8B45A]/50 rounded-3xl p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#5B3FA8] mb-3">
                <Sparkles className="w-5 h-5 text-[#B88A2A]" />
                <h2 className="font-vedic text-lg sm:text-xl font-bold text-[#241B2F]">
                  {copy.sidebarTitle}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#554961] mb-4 leading-relaxed">
                {copy.sidebarDesc}
              </p>
              <p className="text-xs text-[#3B246B] font-semibold bg-[#F3EEE4] p-3.5 rounded-xl border border-[#D8B45A]/40 leading-relaxed">
                {copy.sidebarQuote}
              </p>
            </div>

            <NriTrustStrip compact />

            {/* Representation Visual Card */}
            <div className="bg-[#FFFFFF] border border-[#E7DED0] rounded-3xl p-4 shadow-sm overflow-hidden">
              <div className="relative w-full aspect-[4/4] rounded-2xl overflow-hidden bg-[#241B2F]">
                <img
                  src={PORTRAIT_IMAGES.kundliConsult}
                  alt="Vedic Kundli Analysis - Representation Visual"
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs font-vedic font-bold text-[#FAF8F3]">
                    वैदिक ज्योतिष परामर्श
                  </p>
                  <p className="text-[11px] text-[#FFD97D]">
                    {t.founder.photoNotice}
                  </p>
                </div>
              </div>
            </div>

            {/* 6-Step Consultation Summary */}
            <div className="bg-[#FFFFFF] border border-[#E7DED0] rounded-3xl p-6 sm:p-7 shadow-sm">
              <h3 className="font-vedic text-base sm:text-lg font-bold text-[#241B2F] mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#15803D]" />
                <span>{copy.stepsTitle}</span>
              </h3>
              <ol className="space-y-3 text-xs sm:text-sm text-[#241B2F]">
                <li><strong className="text-[#8A671F] font-cinzel mr-2">01.</strong>Select life area & fill birth details</li>
                <li><strong className="text-[#8A671F] font-cinzel mr-2">02.</strong>Choose exact time or unknown birth time</li>
                <li><strong className="text-[#8A671F] font-cinzel mr-2">03.</strong>Review & send your WhatsApp enquiry</li>
                <li><strong className="text-[#8A671F] font-cinzel mr-2">04.</strong>Receive fees & availability details</li>
                <li><strong className="text-[#8A671F] font-cinzel mr-2">05.</strong>1-on-1 phone / WhatsApp consultation</li>
                <li><strong className="text-[#8A671F] font-cinzel mr-2">06.</strong>Chart insights & calm Vedic guidance</li>
              </ol>
            </div>

            {/* Direct Contact Card */}
            <div className="bg-[#FAF8F3] border border-[#E7DED0] rounded-3xl p-6 sm:p-7 shadow-xs">
              <h3 className="font-vedic text-base font-bold text-[#241B2F] mb-3">
                {copy.directContactTitle}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#554961]">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#15803D] shrink-0" />
                  <a
                    href={PANDIT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#241B2F] hover:text-[#15803D]"
                  >
                    WhatsApp: +91 7986877465
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#5B3FA8] shrink-0" />
                  <a
                    href={`mailto:${PANDIT_INFO.email}`}
                    className="font-medium text-[#241B2F] hover:text-[#5B3FA8] break-all"
                  >
                    {PANDIT_INFO.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram className="w-4 h-4 text-[#B88A2A] shrink-0" />
                  <a
                    href={PANDIT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#241B2F] hover:text-[#5B3FA8]"
                  >
                    Instagram: {PANDIT_INFO.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] text-center">
              <p className="text-[11px] sm:text-xs text-[#554961] leading-relaxed">
                <span className="font-bold text-[#3B246B]">Disclaimer: </span>
                {copy.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
