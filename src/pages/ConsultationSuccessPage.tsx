import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  ArrowLeft,
  MessageSquare,
  Calendar,
  Clock,
  MapPin,
  User,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  Award,
} from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { ConsultationSubmission } from '../types';
import {
  PANDIT_WHATSAPP_NUMBER,
  PANDIT_WHATSAPP_BASE_URL,
  generateWhatsAppMessage,
  buildWhatsAppUrl,
  getTopicDisplay,
} from '../utils/whatsappHelper';

interface ConsultationSuccessPageProps {
  submissionData?: ConsultationSubmission | null;
  onNavigateHome: () => void;
  onNewConsultation: () => void;
}

export const ConsultationSuccessPage: React.FC<ConsultationSuccessPageProps> = ({
  submissionData,
  onNavigateHome,
  onNewConsultation,
}) => {
  const [data, setData] = useState<ConsultationSubmission | null>(submissionData || null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!submissionData) {
      try {
        const stored = localStorage.getItem('pandit_sarwan_consultation');
        if (stored) {
          setData(JSON.parse(stored));
        }
      } catch {
        // ignore storage errors
      }
    }
  }, [submissionData]);

  const messageText =
    data?.messageText ||
    (data
      ? generateWhatsAppMessage({
          name: data.name || data.fullName || '',
          dateOfBirth: data.dateOfBirth || data.dob || '',
          birthTime: data.birthTime || data.tob || '',
          birthPlace: data.birthPlace || data.pob || '',
          consultationTopic: data.consultationTopic || data.topic || '',
          question: data.question || '',
          whatsapp: data.whatsapp || '',
          email: data.email || '',
        })
      : '');

  const whatsappUrl =
    data?.whatsappUrl ||
    (messageText ? buildWhatsAppUrl(messageText) : PANDIT_WHATSAPP_BASE_URL);

  const handleCopyMessage = () => {
    if (messageText) {
      navigator.clipboard?.writeText(messageText);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    }
  };

  const userName = data?.name || data?.fullName || 'श्रद्धालु';
  const displayTopic = getTopicDisplay(data?.consultationTopic || data?.topic);

  return (
    <div id="consultation-confirmation-page" className="min-h-screen bg-[#FAF8F3] text-[#241B2F] pt-6 lg:pt-10 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            id="success-back-home-top"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#5B3FA8] hover:text-[#3B246B] transition-colors py-2 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E7DED0] shadow-xs cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home पर जाएं</span>
          </button>

          <span className="text-xs font-semibold text-[#554961] hidden sm:inline-block">
            {PANDIT_INFO.locationHindi} · {PANDIT_INFO.experienceBadge}
          </span>
        </div>

        {/* Reviewed Enquiry Handoff Card */}
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#E7DED0] shadow-lg p-6 sm:p-10 text-center mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>🙏 ॐ नमः शिवाय 🙏</span>
          </div>

          <div className="w-16 h-16 rounded-full bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D] flex items-center justify-center mx-auto mb-5">
            <MessageSquare className="w-7 h-7" />
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-vedic text-[#241B2F] tracking-tight">
            Consultation Enquiry Preview
          </h1>

          <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#15803D]">
            नीचे दिया गया संदेश WhatsApp में भेजने के लिए तैयार है।
          </p>

          <p className="mt-2 text-xs sm:text-sm text-[#554961] max-w-xl mx-auto leading-relaxed">
            Consultation fees and availability will be shared after your enquiry is reviewed. Click the button below to open WhatsApp and send your message directly.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="reopen-whatsapp-btn"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#15803D] hover:bg-[#166534] shadow-md transition-colors min-h-[48px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-85" />
            </a>

            <button
              type="button"
              onClick={onNewConsultation}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-[#5B3FA8] bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#5B3FA8] cursor-pointer min-h-[48px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Enquiry Form</span>
            </button>
          </div>
        </div>

        {/* Summary & Message Preview */}
        {data && (
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E7DED0] shadow-sm p-6 sm:p-8 mb-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] flex items-start gap-3">
                <User className="w-4 h-4 text-[#B88A2A] mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-[#554961] block">Name</span>
                  <span className="font-bold text-[#241B2F]">{userName}</span>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#5B3FA8] mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-[#554961] block">Topic</span>
                  <span className="font-bold text-[#5B3FA8]">{displayTopic}</span>
                </div>
              </div>
              {(data.dateOfBirth || data.dob) && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#B88A2A] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs text-[#554961] block">Date of Birth</span>
                    <span className="font-bold text-[#241B2F]">{data.dateOfBirth || data.dob}</span>
                  </div>
                </div>
              )}
              {(data.birthTime || data.tob) && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B88A2A] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs text-[#554961] block">Time of Birth</span>
                    <span className="font-bold text-[#241B2F]">{data.birthTime || data.tob}</span>
                  </div>
                </div>
              )}
              {(data.birthPlace || data.pob) && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] flex items-start gap-3 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#B88A2A] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs text-[#554961] block">Birth Place</span>
                    <span className="font-bold text-[#241B2F]">{data.birthPlace || data.pob}</span>
                  </div>
                </div>
              )}
            </div>

            {messageText && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7DED0]">
                  <span className="text-sm font-bold text-[#241B2F]">WhatsApp Enquiry Preview</span>
                  <button
                    onClick={handleCopyMessage}
                    type="button"
                    id="copy-whatsapp-text-btn"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#5B3FA8] bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#5B3FA8] cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15803D]" />
                        <span className="text-[#15803D]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] text-xs sm:text-sm text-[#241B2F] whitespace-pre-wrap font-sans leading-relaxed select-all">
                  {messageText}
                </pre>
              </div>
            )}
          </div>
        )}

        <div className="rounded-3xl bg-[#F3EEE4] border border-[#D8B45A]/60 p-6 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase">
              <Award className="w-4 h-4" />
              <span>{PANDIT_INFO.experienceBadge}</span>
            </div>
            <h2 className="text-xl font-bold font-vedic text-[#241B2F] mt-1">
              {PANDIT_INFO.nameEn} · {PANDIT_INFO.location}
            </h2>
            <p className="text-xs sm:text-sm text-[#554961] mt-1">
              WhatsApp: <strong className="text-[#15803D]">{PANDIT_WHATSAPP_NUMBER}</strong>
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-[#15803D] text-white hover:bg-[#166534] min-h-[48px]"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Open WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
