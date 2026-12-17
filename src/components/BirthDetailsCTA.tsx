import React, { useState, useEffect } from 'react';
import {
  User,
  Calendar,
  Clock,
  MapPin,
  Globe,
  Compass,
  MessageSquareText,
  Phone,
  Mail,
  Shield,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Copy,
  Check,
  AlertCircle,
  Info,
  RotateCcw,
} from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { generateWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsappHelper';
import { useLanguage } from '../context/LanguageContext';

interface BirthDetailsCTAProps {
  selectedServiceName?: string;
  onOpenFullConsultation?: (topic?: string) => void;
  onNavigatePrivacy?: () => void;
}

const COUNTRY_SUGGESTIONS = [
  'India',
  'Canada',
  'United States',
  'United Kingdom',
  'Australia',
  'United Arab Emirates',
  'Singapore',
  'New Zealand',
  'Germany',
  'Other',
];

const CATEGORY_OPTIONS = [
  { id: 'love-relationship', en: 'Love & Relationship', hi: 'प्रेम एवं संबंध (Love & Relationship)', pa: 'ਪਿਆਰ ਅਤੇ ਰਿਸ਼ਤਾ (Love & Relationship)' },
  { id: 'marriage', en: 'Marriage & Kundli Milan', hi: 'विवाह एवं कुंडली मिलान (Marriage & Milan)', pa: 'ਵਿਆਹ ਅਤੇ ਕੁੰਡਲੀ ਮਿਲਾਨ (Marriage)' },
  { id: 'career', en: 'Career & Job', hi: 'करियर एवं नौकरी (Career & Job)', pa: 'ਕਰੀਅਰ ਅਤੇ ਨੌਕਰੀ (Career & Job)' },
  { id: 'business', en: 'Business & Finance', hi: 'व्यापार एवं धन (Business & Finance)', pa: 'ਵਪਾਰ ਅਤੇ ਧਨ (Business & Finance)' },
  { id: 'kundli-analysis', en: 'Kundli Analysis', hi: 'संपूर्ण कुंडली विश्लेषण (Kundli Analysis)', pa: 'ਪੂਰੀ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ (Kundli Analysis)' },
  { id: 'home-vastu', en: 'Vastu Consultation', hi: 'वास्तु परामर्श (Vastu Consultation)', pa: 'ਵਾਸਤੂ ਸਲਾਹ (Vastu Consultation)' },
  { id: 'other', en: 'Other Vedic Query', hi: 'अन्य व्यक्तिगत प्रश्न (Other)', pa: 'ਹੋਰ ਸਵਾਲ (Other)' },
];

export const BirthDetailsCTA: React.FC<BirthDetailsCTAProps> = ({
  selectedServiceName,
  onNavigatePrivacy,
}) => {
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    tob: '',
    birthTimeUnknown: false,
    pob: '',
    country: 'India',
    category: selectedServiceName || 'love-relationship',
    concern: selectedServiceName ? `${selectedServiceName} — consultation query` : '',
    preferredContactMethod: 'whatsapp' as 'whatsapp' | 'phone' | 'email',
    contactDetail: '',
    consentGiven: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready'>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedServiceName) {
      setFormData((prev) => ({
        ...prev,
        category: selectedServiceName,
      }));
    }
  }, [selectedServiceName]);

  const clearError = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = t.birthForm.errors.name;
    }
    if (!formData.dob.trim()) {
      nextErrors.dob = t.birthForm.errors.dob;
    }
    if (!formData.birthTimeUnknown && !formData.tob.trim()) {
      nextErrors.tob = t.birthForm.errors.tob;
    }
    if (!formData.pob.trim()) {
      nextErrors.pob = t.birthForm.errors.pob;
    }
    if (!formData.country.trim()) {
      nextErrors.country = t.birthForm.errors.country;
    }
    if (!formData.category.trim()) {
      nextErrors.category = t.birthForm.errors.category;
    }
    if (!formData.concern.trim() || formData.concern.trim().length < 10) {
      nextErrors.concern = t.birthForm.errors.concern;
    }

    if (formData.preferredContactMethod === 'email') {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactDetail.trim());
      if (!emailOk) {
        nextErrors.contactDetail = t.birthForm.errors.contactEmail;
      }
    } else {
      const digits = formData.contactDetail.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        nextErrors.contactDetail = t.birthForm.errors.contactPhone;
      }
    }

    if (!formData.consentGiven) {
      nextErrors.consentGiven = t.birthForm.errors.consent;
    }

    setErrors(nextErrors);
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    const keys = Object.keys(validationErrors);
    if (keys.length > 0) {
      const firstEl = document.getElementById(`home-field-${keys[0]}`);
      if (firstEl) {
        firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setStatus('preparing');
    try {
      localStorage.setItem(
        'pandit_sarwan_draft',
        JSON.stringify({
          fullName: formData.fullName.trim(),
          dob: formData.dob.trim(),
          birthTime: formData.birthTimeUnknown ? '' : formData.tob.trim(),
          birthTimeUnknown: formData.birthTimeUnknown,
          birthPlace: formData.pob.trim(),
          country: formData.country.trim(),
          question: formData.concern.trim(),
        })
      );
    } catch {
      // Ignore storage failures
    }

    window.setTimeout(() => {
      setStatus('ready');
    }, 120);
  };

  const formattedMessage = generateWhatsAppMessage({
    name: formData.fullName,
    dateOfBirth: formData.dob,
    birthTime: formData.tob,
    birthTimeUnknown: formData.birthTimeUnknown,
    birthPlace: formData.pob,
    country: formData.country,
    consultationTopic: formData.category,
    question: formData.concern,
    preferredContactMethod: formData.preferredContactMethod,
    whatsapp: formData.preferredContactMethod !== 'email' ? formData.contactDetail : undefined,
    email: formData.preferredContactMethod === 'email' ? formData.contactDetail : undefined,
  });

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleCopy = () => {
    navigator.clipboard?.writeText(formattedMessage);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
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

  return (
    <section id="kundli-preview" className="relative py-12 lg:py-16 bg-[#FAF8F3] border-b border-[#E7DED0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#FFFFFF] border border-[#D8B45A]/70 shadow-lg overflow-hidden p-5 sm:p-9 lg:p-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>{t.birthForm.badge}</span>
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold font-vedic text-[#241B2F] text-balance">
              {t.birthForm.headingStart}{' '}
              <span className="gold-gradient-text">{t.birthForm.headingHighlight}</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#554961]">
              {t.birthForm.subtitle}
            </p>

            <p className="mt-3.5 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#F3EEE4] border border-[#D8B45A]/60 text-xs font-semibold text-[#3B246B]">
              <Info className="w-4 h-4 text-[#B88A2A] shrink-0" />
              <span>{t.birthForm.feeNotice}</span>
            </p>
          </div>

          {status === 'ready' ? (
            /* Reviewed WhatsApp Enquiry Handoff State */
            <div
              id="birth-form-handoff-ready"
              className="p-5 sm:p-8 rounded-2xl bg-[#FAF8F3] border border-[#15803D]/40 space-y-5"
            >
              <div className="flex flex-col items-center text-center space-y-2.5">
                <div className="w-14 h-14 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#15803D]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F]">
                  {t.birthForm.submittedTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#554961] max-w-lg leading-relaxed">
                  {t.birthForm.submittedDesc}
                </p>
              </div>

              <div className="rounded-xl bg-[#FFFFFF] border border-[#E7DED0] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7DED0]">
                  <span className="text-xs font-bold text-[#3B246B] uppercase tracking-wider">
                    {t.birthForm.previewLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#5B3FA8] text-xs font-bold text-[#5B3FA8] cursor-pointer"
                  >
                    {copied ? (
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

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-1">
                <a
                  id="birth-form-send-whatsapp-link"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-[#15803D] hover:bg-[#166534] text-[#FFFFFF] shadow-md transition-colors min-h-[48px]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.birthForm.sendWaBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-[#241B2F] bg-[#FFFFFF] border border-[#E7DED0] hover:border-[#5B3FA8] cursor-pointer min-h-[48px]"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#5B3FA8]" />
                  <span>{t.birthForm.refillBtn}</span>
                </button>
              </div>
            </div>
          ) : (
            /* Complete 11-Field Birth Details Enquiry Form */
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* 1. Full Name */}
                <div id="home-field-fullName" className="space-y-1.5">
                  <label htmlFor="birth-full-name" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>{t.birthForm.nameLabel} <span className="text-[#DC2626]">*</span></span>
                  </label>
                  <input
                    id="birth-full-name"
                    type="text"
                    placeholder={t.birthForm.namePlaceholder}
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      clearError('fullName');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border ${
                      errors.fullName ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                    } text-[#241B2F] placeholder-[#6F6578]/60 text-base min-h-[48px]`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* 2. Date of Birth */}
                <div id="home-field-dob" className="space-y-1.5">
                  <label htmlFor="birth-dob" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>{t.birthForm.dobLabel} <span className="text-[#DC2626]">*</span></span>
                  </label>
                  <input
                    id="birth-dob"
                    type="date"
                    value={formData.dob}
                    onChange={(e) => {
                      setFormData({ ...formData, dob: e.target.value });
                      clearError('dob');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border ${
                      errors.dob ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                    } text-[#241B2F] text-base min-h-[48px]`}
                  />
                  {errors.dob && (
                    <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.dob}</span>
                    </p>
                  )}
                </div>

                {/* 3 & 4. Time of Birth + Unknown Option */}
                <div id="home-field-tob" className="space-y-2">
                  <label htmlFor="birth-tob" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>
                      {t.birthForm.tobLabel}{' '}
                      {!formData.birthTimeUnknown && <span className="text-[#DC2626]">*</span>}
                    </span>
                  </label>
                  <input
                    id="birth-tob"
                    type="time"
                    disabled={formData.birthTimeUnknown}
                    value={formData.birthTimeUnknown ? '' : formData.tob}
                    onChange={(e) => {
                      setFormData({ ...formData, tob: e.target.value });
                      clearError('tob');
                    }}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      formData.birthTimeUnknown
                        ? 'bg-[#F3EEE4] border-[#E7DED0] text-[#6F6578] opacity-70 cursor-not-allowed'
                        : errors.tob
                        ? 'bg-[#FEF2F2] border-[#DC2626]'
                        : 'bg-[#FAF8F3] border-[#E7DED0] focus:border-[#5B3FA8]'
                    } text-[#241B2F] text-base min-h-[48px]`}
                  />
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B3FA8] cursor-pointer min-h-[32px]">
                    <input
                      id="birth-tob-unknown"
                      type="checkbox"
                      checked={formData.birthTimeUnknown}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          birthTimeUnknown: e.target.checked,
                          tob: e.target.checked ? '' : formData.tob,
                        });
                        clearError('tob');
                      }}
                      className="w-4 h-4 rounded-sm border-[#E7DED0] text-[#5B3FA8]"
                    />
                    <span>{t.birthForm.tobUnknownLabel}</span>
                  </label>
                  {errors.tob && (
                    <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.tob}</span>
                    </p>
                  )}
                </div>

                {/* 5. Place of Birth */}
                <div id="home-field-pob" className="space-y-1.5">
                  <label htmlFor="birth-pob" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>{t.birthForm.pobLabel} <span className="text-[#DC2626]">*</span></span>
                  </label>
                  <input
                    id="birth-pob"
                    type="text"
                    placeholder={t.birthForm.pobPlaceholder}
                    value={formData.pob}
                    onChange={(e) => {
                      setFormData({ ...formData, pob: e.target.value });
                      clearError('pob');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border ${
                      errors.pob ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                    } text-[#241B2F] placeholder-[#6F6578]/60 text-base min-h-[48px]`}
                  />
                  {errors.pob && (
                    <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.pob}</span>
                    </p>
                  )}
                </div>

                {/* 6. Country */}
                <div id="home-field-country" className="space-y-1.5">
                  <label htmlFor="birth-country" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>{t.birthForm.countryLabel} <span className="text-[#DC2626]">*</span></span>
                  </label>
                  <input
                    id="birth-country"
                    type="text"
                    list="country-suggestions-list"
                    placeholder={t.birthForm.countryPlaceholder}
                    value={formData.country}
                    onChange={(e) => {
                      setFormData({ ...formData, country: e.target.value });
                      clearError('country');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border ${
                      errors.country ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                    } text-[#241B2F] placeholder-[#6F6578]/60 text-base min-h-[48px]`}
                  />
                  <datalist id="country-suggestions-list">
                    {COUNTRY_SUGGESTIONS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                  {errors.country && (
                    <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.country}</span>
                    </p>
                  )}
                </div>

                {/* 7. Consultation Category */}
                <div id="home-field-category" className="space-y-1.5">
                  <label htmlFor="birth-category" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#B88A2A]" />
                    <span>{t.birthForm.categoryLabel} <span className="text-[#DC2626]">*</span></span>
                  </label>
                  <select
                    id="birth-category"
                    value={formData.category}
                    onChange={(e) => {
                      setFormData({ ...formData, category: e.target.value });
                      clearError('category');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border ${
                      errors.category ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                    } text-[#241B2F] text-base min-h-[48px] cursor-pointer`}
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {language === 'en' ? opt.en : language === 'pa' ? opt.pa : opt.hi}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.category}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* 8. Question / Concern */}
              <div id="home-field-concern" className="space-y-1.5">
                <label htmlFor="birth-concern" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                  <MessageSquareText className="w-3.5 h-3.5 text-[#B88A2A]" />
                  <span>{t.birthForm.concernLabel} <span className="text-[#DC2626]">*</span></span>
                </label>
                <textarea
                  id="birth-concern"
                  rows={3}
                  placeholder={t.birthForm.concernPlaceholder}
                  value={formData.concern}
                  onChange={(e) => {
                    setFormData({ ...formData, concern: e.target.value });
                    clearError('concern');
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border ${
                    errors.concern ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                  } text-[#241B2F] placeholder-[#6F6578]/60 text-base resize-y`}
                />
                {errors.concern && (
                  <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.concern}</span>
                  </p>
                )}
              </div>

              {/* 9 & 10. Preferred Contact Method + Contact Input */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-[#3B246B] block">
                    {t.birthForm.contactMethodLabel} <span className="text-[#DC2626]">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={t.birthForm.contactMethodLabel}>
                    {(['whatsapp', 'phone', 'email'] as const).map((method) => {
                      const active = formData.preferredContactMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, preferredContactMethod: method });
                            clearError('contactDetail');
                          }}
                          className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer min-h-[46px] ${
                            active
                              ? 'bg-[#5B3FA8] text-white border-[#5B3FA8]'
                              : 'bg-[#FAF8F3] text-[#241B2F] border-[#E7DED0] hover:border-[#5B3FA8]/50'
                          }`}
                        >
                          {t.birthForm.contactMethods[method]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div id="home-field-contactDetail" className="space-y-1.5">
                  <label htmlFor="birth-contact-detail" className="text-xs font-bold text-[#3B246B] flex items-center gap-1.5">
                    {formData.preferredContactMethod === 'email' ? (
                      <Mail className="w-3.5 h-3.5 text-[#5B3FA8]" />
                    ) : (
                      <Phone className="w-3.5 h-3.5 text-[#15803D]" />
                    )}
                    <span>
                      {formData.preferredContactMethod === 'email'
                        ? t.birthForm.contactDetailLabelEmail
                        : t.birthForm.contactDetailLabelPhone}{' '}
                      <span className="text-[#DC2626]">*</span>
                    </span>
                  </label>
                  <input
                    id="birth-contact-detail"
                    type={formData.preferredContactMethod === 'email' ? 'email' : 'tel'}
                    placeholder={
                      formData.preferredContactMethod === 'email'
                        ? t.birthForm.contactDetailPlaceholderEmail
                        : t.birthForm.contactDetailPlaceholderPhone
                    }
                    value={formData.contactDetail}
                    onChange={(e) => {
                      setFormData({ ...formData, contactDetail: e.target.value });
                      clearError('contactDetail');
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border ${
                      errors.contactDetail ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E7DED0] focus:border-[#5B3FA8]'
                    } text-[#241B2F] placeholder-[#6F6578]/60 text-base min-h-[48px]`}
                  />
                  {errors.contactDetail && (
                    <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.contactDetail}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* 11. Privacy Consent + Clickable Privacy Policy Link */}
              <div id="home-field-consentGiven" className="pt-2 border-t border-[#E7DED0] space-y-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    id="birth-consent"
                    type="checkbox"
                    checked={formData.consentGiven}
                    onChange={(e) => {
                      setFormData({ ...formData, consentGiven: e.target.checked });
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
                    {t.birthForm.consentSuffix}{' '}
                    <span className="text-[#DC2626]">*</span>
                  </span>
                </label>
                {errors.consentGiven && (
                  <p role="alert" className="text-xs text-[#DC2626] flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.consentGiven}</span>
                  </p>
                )}

                <div className="flex items-center gap-2 text-xs text-[#554961]">
                  <Shield className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>{t.birthForm.privacyNote}</span>
                </div>
              </div>

              {/* Submit + Direct WhatsApp */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="submit"
                  id="birth-details-submit-btn"
                  disabled={status === 'preparing'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] disabled:opacity-70 shadow-md transition-colors cursor-pointer min-h-[48px]"
                >
                  <MessageSquare className="w-4 h-4 text-[#FFD97D]" />
                  <span>{status === 'preparing' ? t.birthForm.preparingBtn : t.birthForm.submitBtn}</span>
                </button>

                <div className="text-xs text-[#554961]">
                  {t.birthForm.directWa}{' '}
                  <a
                    href={PANDIT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#15803D] underline font-bold"
                  >
                    +91 7986877465
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
