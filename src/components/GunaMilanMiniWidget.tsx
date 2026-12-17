import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Sparkles,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Star,
  MessageCircle,
  Handshake,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface GunaMilanMiniWidgetProps {
  onNavigateKundli: () => void;
  onNavigateConsultation: (topic?: string) => void;
}

/**
 * Deterministic hash-based Guna score (18 - 36 range).
 * Commutative so (Boy, Girl) matches (Girl, Boy) identically.
 */
function calculateGunaScore(name1: string, name2: string): number {
  const clean1 = name1.trim().toLowerCase();
  const clean2 = name2.trim().toLowerCase();
  if (!clean1 || !clean2) return 18;

  const combined = [clean1, clean2].sort().join('&');
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  const positiveHash = Math.abs(hash);
  // Scale into range 18 to 36 inclusive (19 possibilities: 18..36)
  return 18 + (positiveHash % 19);
}

export const GunaMilanMiniWidget: React.FC<GunaMilanMiniWidgetProps> = ({
  onNavigateKundli,
  onNavigateConsultation,
}) => {
  const [boyName, setBoyName] = useState('');
  const [girlName, setGirlName] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [targetScore, setTargetScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  // Smooth animation for the circular meter when score is calculated (600–900ms)
  useEffect(() => {
    if (!isCalculated || targetScore === 0) return;

    let start = 0;
    const duration = 750; // 750ms within 600-900ms range
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(easeProgress * targetScore);
      setDisplayScore(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, [isCalculated, targetScore]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!boyName.trim() || !girlName.trim()) return;

    const score = calculateGunaScore(boyName, girlName);
    setTargetScore(score);
    setDisplayScore(0);
    setIsCalculated(true);

    // Smooth scroll down slightly to focus on the result
    setTimeout(() => {
      if (resultRef.current) {
        resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 80);
  };

  const handleReset = () => {
    setBoyName('');
    setGirlName('');
    setIsCalculated(false);
    setTargetScore(0);
    setDisplayScore(0);
  };

  // Get result content & fun lines based strictly on score brackets
  const getResultContent = (score: number) => {
    if (score >= 30) {
      return {
        message: 'वाह! जोड़ी में अच्छी compatibility की झलक दिख रही है ❤️',
        funLine: '💖 लगता है chemistry ने attendance पूरी कर रखी है!',
        stars: 5,
        ratingText: t.gunaMilan.highRating,
        meterStroke: '#D8B45A', // Gold
        meterGlow: '#5B3FA8',
      };
    } else if (score >= 25) {
      return {
        message: 'अच्छी bonding की संभावना दिखती है 😊 बातचीत और understanding को मजबूत रखें।',
        funLine: '😊 अच्छी शुरुआत है, अब communication का नंबर है!',
        stars: 5,
        ratingText: t.gunaMilan.goodRating,
        meterStroke: '#5B3FA8', // Purple
        meterGlow: '#D8B45A',
      };
    } else {
      return {
        message: 'हर रिश्ता अपनी कहानी खुद लिखता है 💕 समझदारी और communication सबसे जरूरी हैं।',
        funLine: '😄 दिल की बात साफ रखें, बाकी कहानी आप दोनों लिखेंगे!',
        stars: 5,
        ratingText: t.gunaMilan.balancedRating,
        meterStroke: '#3B246B', // Deep Purple
        meterGlow: '#B88A2A',
      };
    }
  };

  const resultData = getResultContent(targetScore || 28);

  // SVG Circular Meter Math (18..36 over 36 total)
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - ((displayScore || 0) / 36) * circumference;

  const isFormValid = boyName.trim().length > 0 && girlName.trim().length > 0;

  return (
    <section
      id="guna-milan-widget-section"
      className="relative py-6 lg:py-8 bg-gradient-to-r from-[#241B2F] via-[#3B246B] to-[#241B2F] border-y border-[#D8B45A] overflow-hidden"
    >
      {/* Decorative subtle ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-72 bg-gradient-to-r from-[#D8B45A]/10 via-[#5B3FA8]/8 to-[#D8B45A]/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#D8B45A]/60 text-xs font-bold text-[#FFDE82] mb-3 shadow-2xs">
            <Heart className="w-3.5 h-3.5 text-[#FB7185] fill-[#FB7185]" />
            <span className="font-cinzel tracking-wider text-[#FFDE82]">{t.gunaMilan.badge}</span>
            <span className="text-white/40">•</span>
            <span className="text-white/90 font-medium">{t.gunaMilan.quickPreview}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-vedic text-white leading-tight">
            {t.gunaMilan.headingStart} <span className="text-[#FFD97D]">{t.gunaMilan.headingHighlight}</span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-white/90 leading-relaxed">
            {t.gunaMilan.subtitle}
          </p>

          <p className="mt-2 text-[11px] sm:text-xs text-white/70 leading-normal italic">
            {t.gunaMilan.disclaimer}
          </p>
        </div>

        {/* Interactive Mini Form Card */}
        <div
          id="guna-milan-form-card"
          className="rounded-3xl bg-[#FFFFFF] border border-[#E7DED0] shadow-md p-5 sm:p-8 lg:p-9 transition-all relative"
        >
          <form onSubmit={handleCalculate} className="space-y-6">
            
            {/* Two Name Input Cards + Center Connector */}
            <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-3.5 sm:gap-5">
              
              {/* Left: Boy Name Card */}
              <div className="md:col-span-5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A]/60 p-4 sm:p-5 transition-colors focus-within:border-[#5B3FA8] focus-within:ring-2 focus-within:ring-[#5B3FA8]/10 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FA8] uppercase tracking-wider">
                    <span className="text-sm">👨</span> {t.gunaMilan.boyLabel}
                  </span>
                  <span className="text-[11px] font-medium text-[#8C8295]">{t.gunaMilan.boySub}</span>
                </div>
                <input
                  id="boy-name-input"
                  type="text"
                  value={boyName}
                  onChange={(e) => setBoyName(e.target.value)}
                  placeholder={t.gunaMilan.placeholder}
                  maxLength={30}
                  className="w-full bg-[#FFFFFF] border border-[#E7DED0] rounded-xl px-3.5 py-2.5 text-base font-semibold text-[#241B2F] placeholder-[#A399A8] focus:outline-none focus:border-[#5B3FA8] min-h-[48px]"
                  aria-label={t.gunaMilan.boySub}
                />
              </div>

              {/* Center Decorative Heart Icon */}
              <div className="md:col-span-1 flex items-center justify-center my-0.5 md:my-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FAF8F3] to-[#F3EEE4] border border-[#D8B45A] flex items-center justify-center text-[#E11D48] shadow-2xs">
                  <Heart className="w-4 h-4 fill-[#E11D48]" />
                </div>
              </div>

              {/* Right: Girl Name Card */}
              <div className="md:col-span-5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A]/60 p-4 sm:p-5 transition-colors focus-within:border-[#5B3FA8] focus-within:ring-2 focus-within:ring-[#5B3FA8]/10 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FA8] uppercase tracking-wider">
                    <span className="text-sm">👩</span> {t.gunaMilan.girlLabel}
                  </span>
                  <span className="text-[11px] font-medium text-[#8C8295]">{t.gunaMilan.girlSub}</span>
                </div>
                <input
                  id="girl-name-input"
                  type="text"
                  value={girlName}
                  onChange={(e) => setGirlName(e.target.value)}
                  placeholder={t.gunaMilan.placeholder}
                  maxLength={30}
                  className="w-full bg-[#FFFFFF] border border-[#E7DED0] rounded-xl px-3.5 py-2.5 text-base font-semibold text-[#241B2F] placeholder-[#A399A8] focus:outline-none focus:border-[#5B3FA8] min-h-[48px]"
                  aria-label={t.gunaMilan.girlSub}
                />
              </div>

            </div>

            {/* Action Button & Reset */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                id="view-guna-milan-button"
                type="submit"
                disabled={!isFormValid}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 min-h-[48px] shadow-md ${
                  isFormValid
                    ? 'bg-[#5B3FA8] hover:bg-[#4A308E] text-white shadow-[#5B3FA8]/25 cursor-pointer transform hover:-translate-y-0.5'
                    : 'bg-[#E7DED0] text-[#8C8295] cursor-not-allowed shadow-none'
                }`}
              >
                <span>{t.gunaMilan.submitBtn}</span>
              </button>

              {isCalculated && (
                <button
                  id="reset-guna-milan-button"
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-[#E7DED0] bg-[#FFFFFF] hover:bg-[#FAF8F3] text-xs font-semibold text-[#6F6578] transition-colors min-h-[48px] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.gunaMilan.resetBtn}</span>
                </button>
              )}
            </div>

          </form>

          {/* ==================================================
              COMPACT POPUP MODAL (When isCalculated)
             ================================================== */}
          {isCalculated && (
            <div
              id="guna-milan-result-modal"
              role="dialog"
              aria-modal="true"
              onClick={() => setIsCalculated(false)}
              className="fixed inset-0 z-50 bg-[#160D24]/70 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <div
                ref={resultRef}
                id="guna-milan-result-card"
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md rounded-2xl bg-[#FFFFFF] border-2 border-[#D8B45A] p-5 sm:p-6 shadow-2xl text-center"
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setIsCalculated(false)}
                  aria-label="Close popup"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F3] hover:bg-[#F3EEE4] border border-[#E7DED0] text-[#241B2F] font-bold flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>

                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F3] border border-[#D8B45A]/60 text-xs font-bold text-[#B88A2A] mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#D8B45A]" />
                  <span>{t.gunaMilan.modalBadge}</span>
                </div>

                {/* Couple Names */}
                <div className="flex items-center justify-center flex-wrap gap-2 text-sm sm:text-base font-bold font-vedic text-[#241B2F]">
                  <span className="px-3 py-1 rounded-xl bg-[#FAF8F3] border border-[#E7DED0]">
                    👨 {boyName.trim()}
                  </span>
                  <Heart className="w-4 h-4 text-[#E11D48] fill-[#E11D48]" />
                  <span className="px-3 py-1 rounded-xl bg-[#FAF8F3] border border-[#E7DED0]">
                    👩 {girlName.trim()}
                  </span>
                </div>

                {/* Compact Score */}
                <div className="my-4 p-4 rounded-xl bg-gradient-to-br from-[#FAF8F3] to-[#F3EEE4] border border-[#D8B45A]/40">
                  <div className="text-3xl sm:text-4xl font-extrabold font-cinzel text-[#5B3FA8] tabular-nums">
                    {displayScore} <span className="text-lg text-[#8A671F]">/ 36</span>
                  </div>
                  <div className="text-sm font-bold text-[#241B2F] mt-1">{resultData.ratingText}</div>
                </div>

                <p className="text-xs text-[#554961] leading-relaxed mb-4">
                  {t.gunaMilan.modalNote}
                </p>

                {/* Direct WhatsApp CTA */}
                <a
                  href={`https://wa.me/917986877465?text=${encodeURIComponent(
                    `नमस्ते पंडित जी, मुझे 36 गुण मिलान करवाना है।\nलड़का: ${boyName.trim()}\nलड़की: ${girlName.trim()}\nQuick Score: ${displayScore}/36`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-sm font-bold text-white shadow-md transition-all min-h-[48px]"
                >
                  <span>{t.gunaMilan.modalWaBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

