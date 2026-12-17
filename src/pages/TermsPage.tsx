import React from 'react';
import { BookOpen, Sparkles, ArrowLeft, Shield, CheckCircle2 } from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';

interface TermsPageProps {
  onNavigateHome: () => void;
  onOpenConsultation: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({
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
            <BookOpen className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>परामर्श नियम एवं शर्तें • TERMS OF CONSULTATION</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-vedic text-[#241B2F] leading-tight">
            परामर्श नियम एवं शर्तें (Terms & Conditions)
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[#6F6578]">
            पंडित सरवन जी (हरिद्वार) द्वारा प्रदान किए जाने वाले वैदिक ज्योतिषीय मार्गदर्शन और सेवाओं से जुड़े नियम एवं स्पष्टीकरण।
          </p>
        </div>

        {/* Content Blocks */}
        <div className="bg-[#FFFFFF] border border-[#E7DED0] rounded-3xl p-8 sm:p-12 shadow-sm space-y-8 text-sm sm:text-base text-[#6F6578] leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#5B3FA8]" />
              <span>1. ज्योतिषीय मार्गदर्शन का स्वरूप</span>
            </h2>
            <p>
              पंडित सरवन जी द्वारा प्रदान किया जाने वाला परामर्श पारंपरिक पाराशरी ज्योतिष, गोचर एवं वैदिक सूत्रों के अध्ययन पर आधारित है। यह जीवन में निर्णय लेने और दिशा समझने के लिए एक आध्यात्मिक दृष्टिकोण और मार्गदर्शन है।
            </p>
          </section>

          <div className="border-t border-[#E7DED0]" />

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F] flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#B88A2A]" />
              <span>2. कानूनी व चिकित्सा परामर्श का विकल्प नहीं</span>
            </h2>
            <p>
              ज्योतिषीय परामर्श किसी भी रूप में पेशेवर कानूनी, वित्तीय या योग्य डॉक्टर द्वारा दिए जाने वाले चिकित्सीय उपचार का विकल्प नहीं है। किसी भी गंभीर स्वास्थ्य या कानूनी समस्या के लिए संबंधित क्षेत्र के प्रमाणित विशेषज्ञों से सलाह लेना आवश्यक है।
            </p>
          </section>

          <div className="border-t border-[#E7DED0]" />

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
              <span>3. जन्म विवरण की सटीकता</span>
            </h2>
            <p>
              कुंडली और ग्रहों की स्थिति का विश्लेषण आपके द्वारा प्रदान की गई जन्म तिथि, जन्म समय और जन्म स्थान की सटीकता पर निर्भर करता है। कृपया परामर्श से पूर्व अपने सटीक विवरण उपलब्ध कराएं।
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
