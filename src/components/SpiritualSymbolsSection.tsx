import React from 'react';
import { Sparkles, Info } from 'lucide-react';

interface SymbolItem {
  id: string;
  nameHi: string;
  nameEn: string;
  significance: string;
  isPrimary: boolean;
  svgIcon: React.ReactNode;
}

export const SpiritualSymbolsSection: React.FC = () => {
  const primarySymbols: SymbolItem[] = [
    {
      id: 'symbol-om',
      nameHi: 'ॐ (प्रणव)',
      nameEn: 'Om / Aum',
      significance: 'आदि ध्वनि, मानसिक एकाग्रता एवं ब्रह्मांडीय चेतना का सार्वभौमिक प्रतीक',
      isPrimary: true,
      svgIcon: (
        <svg
          viewBox="0 0 64 64"
          className="w-8 h-8 text-[#5B3FA8] transition-transform duration-300 group-hover:scale-105"
          fill="currentColor"
          aria-hidden="true"
        >
          <text
            x="32"
            y="43"
            fontFamily="'Noto Serif Devanagari', 'Cinzel', serif"
            fontSize="36"
            fontWeight="bold"
            textAnchor="middle"
            fill="currentColor"
          >
            ॐ
          </text>
        </svg>
      ),
    },
    {
      id: 'symbol-lotus',
      nameHi: 'कमल पुष्प (पद्म)',
      nameEn: 'Lotus Blossom',
      significance: 'संसार में रहकर भी सात्विकता, पवित्रता एवं ज्ञान के प्रस्फुटन का प्रतीक',
      isPrimary: true,
      svgIcon: (
        <svg
          viewBox="0 0 64 64"
          className="w-8 h-8 text-[#B88A2A] transition-transform duration-300 group-hover:scale-105"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Central Petal */}
          <path d="M32 14 C32 14 26 28 32 44 C38 28 32 14 32 14 Z" fill="#D8B45A" fillOpacity="0.2" />
          {/* Left Petals */}
          <path d="M32 44 C22 36 12 28 16 18 C24 24 28 34 32 44 Z" />
          <path d="M32 44 C18 42 8 36 10 26 C18 30 26 38 32 44 Z" />
          {/* Right Petals */}
          <path d="M32 44 C42 36 52 28 48 18 C40 24 36 34 32 44 Z" />
          <path d="M32 44 C46 42 56 36 54 26 C46 30 38 38 32 44 Z" />
          {/* Base Calyx */}
          <path d="M22 47 C28 51 36 51 42 47" strokeWidth="2.5" />
          <circle cx="32" cy="46" r="2" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: 'symbol-prayer-hands',
      nameHi: 'प्रणाम / अंजलि मुद्रा',
      nameEn: 'Prayer Hands (Namaste)',
      significance: 'आत्मिक सम्मान, अहंकार-मुक्ति, समर्पण एवं परस्पर सौहार्द की अभिव्यक्ति',
      isPrimary: true,
      svgIcon: (
        <svg
          viewBox="0 0 64 64"
          className="w-8 h-8 text-[#5B3FA8] transition-transform duration-300 group-hover:scale-105"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Anjali Mudra / Folded Palms in elegant line art */}
          <path d="M32 12 L32 48" strokeDasharray="1 3" strokeWidth="1" />
          {/* Left Hand Silhouette */}
          <path d="M32 13 C29 17 24 26 23 34 C22 41 26 48 31 51" fill="#5B3FA8" fillOpacity="0.1" />
          <path d="M26 25 C23 30 20 37 21 44 C22 48 25 51 28 52" />
          {/* Right Hand Silhouette */}
          <path d="M32 13 C35 17 40 26 41 34 C42 41 38 48 33 51" fill="#5B3FA8" fillOpacity="0.1" />
          <path d="M38 25 C41 30 44 37 43 44 C42 48 39 51 36 52" />
          {/* Base wrist curve */}
          <path d="M25 54 C29 56 35 56 39 54" strokeWidth="2.5" />
          {/* Subtle divine aura dot */}
          <circle cx="32" cy="8" r="1.5" fill="#D8B45A" stroke="none" />
        </svg>
      ),
    },
    {
      id: 'symbol-trishula',
      nameHi: 'त्रिशूल (शक्ति व विवेक)',
      nameEn: 'Trishula',
      significance: 'सत्त्व, रज और तम तीनों गुणों के संतुलन तथा आंतरिक आत्म-नियंत्रण का बोधक',
      isPrimary: true,
      svgIcon: (
        <svg
          viewBox="0 0 64 64"
          className="w-8 h-8 text-[#B88A2A] transition-transform duration-300 group-hover:scale-105"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Central Prong */}
          <path d="M32 8 L32 56" strokeWidth="2.5" />
          <path d="M30 14 L32 8 L34 14 Z" fill="#B88A2A" />
          {/* Left Curved Prong */}
          <path d="M18 16 C20 28 26 36 32 38" />
          <path d="M16 20 L18 16 L22 18 Z" fill="#B88A2A" />
          {/* Right Curved Prong */}
          <path d="M46 16 C44 28 38 36 32 38" />
          <path d="M48 20 L46 16 L42 18 Z" fill="#B88A2A" />
          {/* Base Damaru ring detail */}
          <path d="M28 42 H36" strokeWidth="2" />
          <path d="M29 45 H35" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      id: 'symbol-shankha',
      nameHi: 'शंख (मांगलिक नाद)',
      nameEn: 'Conch / Shankha',
      significance: 'मांगलिक अवसरों का शुभारंभ, सकारात्मक वातावरण एवं पवित्र ध्वनि का द्योतक',
      isPrimary: true,
      svgIcon: (
        <svg
          viewBox="0 0 64 64"
          className="w-8 h-8 text-[#5B3FA8] transition-transform duration-300 group-hover:scale-105"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Conch Spiral Body */}
          <path
            d="M20 38 C16 32 17 22 24 16 C32 10 44 12 48 20 C52 28 50 38 42 46 C36 52 26 54 22 50 C18 46 18 40 22 36 C28 30 36 30 40 34"
            fill="#5B3FA8"
            fillOpacity="0.08"
          />
          {/* Internal Swirl Ribs */}
          <path d="M24 16 C30 20 38 24 44 32" strokeWidth="1.5" />
          <path d="M20 26 C26 30 34 34 38 42" strokeWidth="1.5" />
          {/* Tip / Mouthpiece */}
          <path d="M48 20 L54 16" strokeWidth="2.5" />
          <circle cx="54" cy="16" r="1.5" fill="#D8B45A" stroke="none" />
        </svg>
      ),
    },
  ];

  const secondarySymbols: SymbolItem[] = [
    {
      id: 'symbol-swastika',
      nameHi: 'स्वस्तिक (कल्याण)',
      nameEn: 'Swastika (Vedic Motif)',
      significance: 'सर्वजन कल्याण, चतुर्दिशाओं की शुभता एवं मांगलिकता का प्राचीन वैदिक रेखांकन',
      isPrimary: false,
      svgIcon: (
        <svg
          viewBox="0 0 48 48"
          className="w-6 h-6 text-[#B88A2A]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Sacred Vedic Swastika Line Geometry */}
          <path d="M24 6 V42" />
          <path d="M6 24 H42" />
          <path d="M24 6 H40" />
          <path d="M42 24 V40" />
          <path d="M24 42 H8" />
          <path d="M6 24 V8" />
          {/* Four Auspicious Quadrant Dots */}
          <circle cx="15" cy="15" r="1.5" fill="#B88A2A" stroke="none" />
          <circle cx="33" cy="15" r="1.5" fill="#B88A2A" stroke="none" />
          <circle cx="15" cy="33" r="1.5" fill="#B88A2A" stroke="none" />
          <circle cx="33" cy="33" r="1.5" fill="#B88A2A" stroke="none" />
        </svg>
      ),
    },
    {
      id: 'symbol-dhvaja',
      nameHi: 'ध्वज (धर्म पताका)',
      nameEn: 'Dhvaja (Sacred Pennant)',
      significance: 'सत्य, धर्म एवं आध्यात्मिक विजय व निष्ठा का प्राचीन शास्त्रीय प्रतीक',
      isPrimary: false,
      svgIcon: (
        <svg
          viewBox="0 0 48 48"
          className="w-6 h-6 text-[#5B3FA8]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Staff */}
          <path d="M14 6 V42" strokeWidth="2.5" />
          <circle cx="14" cy="6" r="2" fill="#D8B45A" stroke="none" />
          {/* Triangular Pennant with double tail */}
          <path
            d="M14 10 L38 18 L28 24 L38 30 L14 34 Z"
            fill="#5B3FA8"
            fillOpacity="0.15"
          />
          <path d="M14 10 L38 18 L28 24 L38 30 L14 34" />
        </svg>
      ),
    },
    {
      id: 'symbol-naga',
      nameHi: 'नाग (अनंत सजगता)',
      nameEn: 'Naga (Eternal Consciousness)',
      significance: 'कुंडलिनी ऊर्जा, आंतरिक सजगता एवं अनन्त समय-चक्र (शेषनाग) की शास्त्रीय अवधारणा',
      isPrimary: false,
      svgIcon: (
        <svg
          viewBox="0 0 48 48"
          className="w-6 h-6 text-[#B88A2A]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Elegant Cobra / Shesha Silhouette in fine linework */}
          <path
            d="M24 10 C20 10 16 14 16 20 C16 25 20 28 24 30 C28 32 32 35 32 38 C32 41 29 43 24 43 C19 43 16 40 16 38"
            strokeWidth="2"
          />
          {/* Hood Arch */}
          <path d="M18 16 C20 12 28 12 30 16" strokeWidth="2" />
          <circle cx="24" cy="14" r="1.5" fill="#D8B45A" stroke="none" />
          {/* Lower Coiling Arc */}
          <path d="M22 43 C24 45 28 45 30 43" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="spiritual-symbols-section"
      aria-label="भारतीय आध्यात्मिक प्रतीक - Indian Cultural & Spiritual Symbols"
      className="relative py-14 sm:py-18 bg-[#FAF8F3] border-y border-[#E7DED0] overflow-hidden"
    >
      {/* Background Decorative Ambient Radial Gradient */}
      <div
        className="absolute inset-0 bg-radial-[at_50%_40%] from-[#FFFFFF] via-[#FAF8F3] to-[#F3EEE4] opacity-80 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8B45A]/70 text-xs font-bold text-[#5B3FA8] mb-3.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" aria-hidden="true" />
            <span className="font-cinzel tracking-wider uppercase">SACRED VEDIC ICONOGRAPHY</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-vedic text-[#241B2F] tracking-tight">
            भारतीय आध्यात्मिक प्रतीक
          </h2>

          <p className="mt-3 text-xs sm:text-sm md:text-base text-[#6F6578] leading-relaxed max-w-2xl mx-auto">
            सनातन वैदिक परंपरा में प्रत्येक प्रतीक चेतना, ज्ञान और आत्मिक संतुलन का दार्शनिक संदेश देता है। यह भारतीय संस्कृति की प्राचीन शास्त्रीय धरोहर का दिग्दर्शन है।
          </p>
        </div>

        {/* 2. Primary 5 Sacred Symbols (Main Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-8">
          {primarySymbols.map((item) => (
            <article
              key={item.id}
              id={item.id}
              tabIndex={0}
              aria-label={`${item.nameHi} - ${item.nameEn}: ${item.significance}`}
              className="group bg-[#FFFFFF] rounded-2xl p-5 border border-[#E7DED0] hover:border-[#D8B45A] hover:shadow-md transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden focus:outline-hidden focus:ring-2 focus:ring-[#5B3FA8]/30"
            >
              {/* Subtle Corner Glow on Hover */}
              <div
                className="absolute top-0 right-0 w-16 h-16 bg-[#D8B45A]/5 rounded-bl-full pointer-events-none transition-opacity duration-300 group-hover:bg-[#D8B45A]/15"
                aria-hidden="true"
              />

              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A]/40 flex items-center justify-center mb-4 shadow-2xs transition-colors duration-300 group-hover:bg-[#FFFFFF] group-hover:border-[#5B3FA8]/50">
                {item.svgIcon}
              </div>

              {/* Title in Vedic Devanagari */}
              <h3 className="text-base sm:text-lg font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors">
                {item.nameHi}
              </h3>

              {/* English Subtitle */}
              <p className="text-[11px] font-cinzel font-bold text-[#B88A2A] tracking-wider uppercase mt-0.5 mb-2">
                {item.nameEn}
              </p>

              {/* Philosophical / Cultural Meaning */}
              <p className="text-xs text-[#6F6578] leading-relaxed line-clamp-3 group-hover:text-[#3B246B] transition-colors">
                {item.significance}
              </p>
            </article>
          ))}
        </div>

        {/* 3. Secondary Subtle Auspicious Decorative Strip (3 Symbols) */}
        <div className="bg-[#FFFFFF]/80 backdrop-blur-xs rounded-2xl border border-[#E7DED0] p-4 sm:p-5 shadow-2xs">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Left Label */}
            <div className="flex items-center gap-2 text-left shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#B88A2A]" aria-hidden="true" />
              <span className="text-xs font-bold font-cinzel text-[#3B246B] uppercase tracking-wider">
                शास्त्रीय मंगल रेखांकन (Auspicious Motifs)
              </span>
            </div>

            {/* Right 3 Secondary Symbols Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full md:w-auto">
              {secondarySymbols.map((item) => (
                <div
                  key={item.id}
                  id={item.id}
                  tabIndex={0}
                  aria-label={`${item.nameHi} - ${item.nameEn}: ${item.significance}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] hover:border-[#D8B45A]/70 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#D8B45A]/30 flex items-center justify-center shrink-0 shadow-2xs">
                    {item.svgIcon}
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold font-vedic text-[#241B2F]">
                      {item.nameHi}
                    </h4>
                    <p className="text-[10px] text-[#6F6578] line-clamp-1 font-medium">
                      {item.significance}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* 4. Respectful Cultural Disclaimer Note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-[11px] text-[#6F6578]">
          <Info className="w-3.5 h-3.5 text-[#B88A2A] shrink-0" aria-hidden="true" />
          <span>
            यह प्रतीक भारतीय सनातन संस्कृति और वैदिक दर्शन के पावन आदरणीय तत्त्व हैं, जो सकारात्मक चिंतन और एकाग्रता को प्रेरित करते हैं।
          </span>
        </div>

      </div>
    </section>
  );
};
