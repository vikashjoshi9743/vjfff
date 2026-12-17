import React from 'react';
import { Shield, Sparkles, ArrowLeft, Lock, CheckCircle2 } from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';

interface PrivacyPageProps {
  onNavigateHome: () => void;
  onOpenConsultation: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({
  onNavigateHome,
  onOpenConsultation,
}) => {
  return (
    <div className="w-full bg-[#FAF8F3] text-[#241B2F] pt-6 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3FA8] hover:text-[#3B246B] mb-8 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>मुख्य पृष्ठ पर वापस जाएं (Back to Home)</span>
        </button>

        {/* Header */}
        <div className="bg-[#FFFFFF] border border-[#E7DED0] rounded-3xl p-8 sm:p-12 shadow-sm mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EEE4] border border-[#D8B45A]/60 text-xs font-bold text-[#5B3FA8] mb-4">
            <Shield className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>गोपनीयता नीति • PRIVACY POLICY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-vedic text-[#241B2F] leading-tight">
            गोपनीयता नीति (Privacy Policy)
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[#6F6578]">
            पंडित सरवन जी (हरिद्वार) की आधिकारिक वेबसाइट पर आपकी व्यक्तिगत एवं जन्म जानकारी की सुरक्षा हमारी सर्वोच्च प्राथमिकता है।
          </p>
        </div>

        {/* Content Blocks */}
        <div className="bg-[#FFFFFF] border border-[#E7DED0] rounded-3xl p-8 sm:p-12 shadow-sm space-y-8 text-sm sm:text-base text-[#6F6578] leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F] flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#5B3FA8]" />
              <span>1. जानकारी का संग्रह एवं उपयोग</span>
            </h2>
            <p>
              परामर्श (Consultation) के दौरान आपके द्वारा प्रदान की जाने वाली जानकारी जैसे: आपका नाम, मोबाइल नंबर, ईमेल, जन्म तिथि, जन्म समय, जन्म स्थान एवं प्रश्न केवल आपकी कुंडली के ज्योतिषीय विश्लेषण और मार्गदर्शन के लिए उपयोग की जाती है।
            </p>
          </section>

          <div className="border-t border-[#E7DED0]" />

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
              <span>2. डेटा गोपनीयता एवं सुरक्षा (Data Confidentiality)</span>
            </h2>
            <p>
              आपकी जानकारी को किसी भी तीसरे पक्ष (Third Party) के साथ साझा, किराए पर या बेचा नहीं जाता है। आपका परामर्श पूर्ण रूप से गोपनीय और व्यक्तिगत रहता है।
            </p>
          </section>

          <div className="border-t border-[#E7DED0]" />

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B88A2A]" />
              <span>3. संपर्क व सहायता</span>
            </h2>
            <p>
              यदि आपको अपनी जानकारी की गोपनीयता या परामर्श से संबंधित कोई भी प्रश्न हो, तो आप सीधे हमारे आधिकारिक WhatsApp (<span className="text-[#15803D] font-semibold">{PANDIT_INFO.phone}</span>) या ईमेल (<span className="text-[#5B3FA8] font-semibold">{PANDIT_INFO.email}</span>) पर संपर्क कर सकते हैं।
            </p>
          </section>

          {/* Action CTAs */}
          <div className="pt-6 border-t border-[#E7DED0] flex flex-wrap gap-4 items-center justify-between">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              परामर्श शुरू करें
            </button>
            <a
              href={PANDIT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors min-h-[44px] inline-flex items-center"
            >
              WhatsApp पर संपर्क करें
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
